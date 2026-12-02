"use client";

import { useEffect, useState } from "react";

export default function ShareButtons({ title }: { title: string }) {
  const [url, setUrl] = useState("");
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    setUrl(window.location.href.split("#")[0]);
  }, []);

  const text = `${title} – Netaji Club, Hulurisingha`;
  const facebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`;

  async function copy(message: string) {
    try {
      await navigator.clipboard.writeText(url);
      setNote(message);
    } catch {
      setNote(`Copy this link: ${url}`);
    }
    setTimeout(() => setNote(null), 4000);
  }

  const btn =
    "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90";

  return (
    <div className="mt-6">
      <p className="text-sm font-semibold text-slate-700">Share this event</p>
      <div className="mt-2 flex flex-wrap gap-3">
        <a
          href={url ? facebook : "#"}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} bg-[#1877F2]`}
        >
          Facebook
        </a>
        <a
          href={url ? whatsapp : "#"}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} bg-[#25D366]`}
        >
          WhatsApp
        </a>
        {/* Instagram has no web share link: copy the link, then paste it in a post/story/DM. */}
        <button
          type="button"
          onClick={() => {
            copy("Link copied! Paste it in your Instagram post, story or message.");
            window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
          }}
          className={`${btn} bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF]`}
        >
          Instagram
        </button>
        <button
          type="button"
          onClick={() => copy("Link copied!")}
          className={`${btn} bg-slate-700`}
        >
          Copy link
        </button>
      </div>
      {note && (
        <p role="status" className="mt-2 text-sm text-orange-700">
          {note}
        </p>
      )}
    </div>
  );
}
