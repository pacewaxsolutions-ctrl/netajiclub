import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact | Netaji Club, Hulurisingha" };

export default function Contact() {
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 md:grid-cols-2">
      <div>
        <h1 className="text-3xl font-bold">Contact us</h1>
        <p className="mt-4 text-slate-700">
          Questions about membership, coaching or events? Send us a message.
        </p>
        <ul className="mt-6 space-y-2 text-sm text-slate-600">
          <li>📍 Netaji Club, Hulurisingha, Main Road</li>
          <li>📞 +91 00000 00000</li>
          <li>✉️ info@netajiclub.example</li>
        </ul>
      </div>
      <ContactForm />
    </div>
  );
}
