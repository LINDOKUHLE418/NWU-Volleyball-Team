import { useState, useCallback } from 'react';
import { siteConfig } from '../config/siteConfig';
import { validators } from '../utils/validators';
import { submitJoinRequest } from '../services/api';

const FIELDS = [
  { key: 'fullName', prompt: 'What is your full name?', type: 'text' },
  { key: 'studentNumber', prompt: 'What is your student number?', type: 'text' },
  { key: 'email', prompt: 'What is your email address?', type: 'text' },
  { key: 'phoneNumber', prompt: 'What is your phone number?', type: 'text' },
  { key: 'position', prompt: 'What is your preferred position?', type: 'choice' },
  { key: 'experienceLevel', prompt: 'What is your volleyball experience level?', type: 'choice' },
];

const LABELS = {
  fullName: 'Name',
  studentNumber: 'Student Number',
  email: 'Email',
  phoneNumber: 'Phone',
  position: 'Position',
  experienceLevel: 'Experience',
};

const bot = (text, extra = {}) => ({ from: 'bot', text, ...extra });
const user = (text) => ({ from: 'user', text });

const INFO_MENU = [
  { id: 'whoCanJoin', label: 'Who can join?' },
  { id: 'howToJoin', label: 'How to join' },
  { id: 'practiceLocation', label: 'Practice location' },
  { id: 'practiceTimes', label: 'Practice times' },
  { id: 'tournaments', label: 'Tournaments' },
  { id: 'contact', label: 'Contact us' },
];

export function useChat() {
  const [messages, setMessages] = useState([
    bot('Hi 👋 Welcome to the NWU Volleyball Team! 🏐'),
    bot('Are you interested in joining our team?'),
  ]);
  const [step, setStep] = useState('interest'); // interest | field | confirm | editPick | info | submitting | done
  const [fieldIndex, setFieldIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [editing, setEditing] = useState(false);

  const push = useCallback((...msgs) => setMessages((m) => [...m, ...msgs]), []);

  const askField = (i) => {
    setFieldIndex(i);
    setStep('field');
    push(bot(FIELDS[i].prompt));
  };

  const showSummary = (data) => {
    const lines = FIELDS.map((f) => `${LABELS[f.key]}: ${data[f.key]}`).join('\n');
    setStep('confirm');
    push(bot(`Please confirm that your details are correct:\n\n${lines}`));
  };

  const chooseInterest = (wantsToJoin) => {
    if (wantsToJoin) {
      push(user('Yes, I want to join'), bot('Awesome! 🏐 Please provide your details so that our team can contact you.'));
      askField(0);
    } else {
      push(user('No, I just want information'), bot('No problem! What would you like to know?'));
      setStep('info');
    }
  };

  const showInfo = (id) => {
    const item = INFO_MENU.find((m) => m.id === id);
    push(user(item.label), bot(siteConfig.chat.info[id]));
  };

  const answer = (value) => {
    const field = FIELDS[fieldIndex];
    const clean = value.trim();

    if (field.type === 'text') {
      const error = validators[field.key](clean);
      if (error) {
        push(user(clean), bot(error));
        return;
      }
    }

    const next = { ...answers, [field.key]: clean };
    setAnswers(next);
    push(user(clean));

    if (editing) {
      setEditing(false);
      showSummary(next);
    } else if (fieldIndex + 1 < FIELDS.length) {
      push(bot('Thank you!'));
      askField(fieldIndex + 1);
    } else {
      showSummary(next);
    }
  };

  const startEdit = () => {
    push(user('Edit'), bot('Which detail would you like to change?'));
    setStep('editPick');
  };

  const pickEdit = (key) => {
    const i = FIELDS.findIndex((f) => f.key === key);
    setEditing(true);
    push(user(LABELS[key]));
    askField(i);
  };

  const confirm = async () => {
    push(user('Confirm'));
    setStep('submitting');
    try {
      await submitJoinRequest(answers);
      push(
        bot('Thank you! 🎉 Your details have been submitted successfully.'),
        bot('You can now join the NWU Volleyball Team WhatsApp group using the button below.', { whatsapp: true })
      );
      setStep('done');
    } catch (err) {
      push(bot(`${err.message}`));
      setStep('confirm');
    }
  };

  const restart = () => {
    setAnswers({});
    setEditing(false);
    setFieldIndex(0);
    setMessages([bot('Hi 👋 Welcome to the NWU Volleyball Team! 🏐'), bot('Are you interested in joining our team?')]);
    setStep('interest');
  };

  return {
    messages, step, field: FIELDS[fieldIndex], fields: FIELDS, labels: LABELS, infoMenu: INFO_MENU,
    chooseInterest, answer, showInfo, startEdit, pickEdit, confirm, restart,
  };
}