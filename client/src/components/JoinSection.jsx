import { siteConfig, isRealLink } from '../config/siteConfig';

export default function JoinSection() {
  const hasWhatsapp = isRealLink(siteConfig.whatsappLink);

  return (
    <section id="join" className="bg-slate-900 px-4 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Join the Team</h2>
        <p className="mt-4 text-slate-300">
          Love volleyball? Whether you are a beginner or an experienced player, you are welcome.
          Chat with us to submit your details, or join our WhatsApp community.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={() => document.querySelector('[aria-label="Open chat"]')?.click()}
            className="w-full rounded-full bg-sky-500 px-8 py-3 font-semibold text-white hover:bg-sky-400 sm:w-auto"
          >
            Join the Team
          </button>
          <a
            href={hasWhatsapp ? siteConfig.whatsappLink : '#join'}
            target={hasWhatsapp ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="w-full rounded-full bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-500 sm:w-auto"
          >
            Join our WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}