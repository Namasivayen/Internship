function Contact() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">Contact Us</h2>
      <form className="space-y-4 max-w-md">
        <input
          type="text"
          placeholder="Your Name"
        />
        <input
          type="email"
          placeholder="Your Email"
        />
        <textarea
          placeholder="Message"
        />
        <button>
          Send
        </button>
      </form>
    </div>
  );
}

export default Contact;
