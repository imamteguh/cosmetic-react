import { FaClock, FaEnvelope, FaMapMarkedAlt, FaPhoneAlt } from "react-icons/fa"
import contactImg from '../assets/contactImg.png'

const Contact = () => {

  const contectItems = [
    {
      icon: <FaMapMarkedAlt className="text-pink-600 text-xl" />,
      title: 'Our Location',
      content: (
        <p className="text-gray-600">
          123 Beauty Avenue, Medical Districk <br />
          London
        </p>
      )
    },
    {
      icon: <FaPhoneAlt className="text-pink-600 text-xl" />,
      title: 'Phone Numbers',
      content: (
        <p className="text-gray-600">
          Appointments: <a href="#" className="hover:text-pink-600">+44 11 234 5678</a> <br />
          Emergency: <a href="#" className="hover:text-pink-600">+44 22 234 5678</a>
        </p>
      )
    },
    {
      icon: <FaEnvelope className="text-pink-600 text-xl" />,
      title: 'Emails',
      content: (
        <p className="text-gray-600">
          <a href="#" className="hover:text-pink-600">info@glamorclinic.com</a> <br />
          <a href="#" className="hover:text-pink-600">appointment@glamorclinic.com</a>
        </p>
      )
    },
    {
      icon: <FaClock className="text-pink-600 text-xl" />,
      title: 'Working Hours',
      content: (
        <p className="text-gray-600">
          Sunday - Thursday: 9:00 AM - 8:00 PM <br />
          Friday: 2:00 PM - 9:00 PM <br />
          Saturday: Closed
        </p>
      )
    },
  ]

  const services = [
    {value: 'botox', label: 'Botox Treatments'},
    {value: 'fillers', label: 'Dermal Fillers'},
    {value: 'laser', label: 'Laser Therapy'},
    {value: 'facelift', label: 'Mon-Surgical Facelift'},
    {value: 'other', label: 'Other'},
  ]

  return (
    <article id='contact' className="py-20 overflow-hidden bg-gradient-to-r from-pink-100 to-purple-100">
      <div className="container mx-auto px-4">
        <header data-aos='fade-up' data-aos-delay='400' className="text-center mb-16 relative">
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-24 h-24 rounded-full bg-pink-300 opacity-30 z-0"></div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 relative z-10">
            Contact <span className="text-pink-600">Our Clinic</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto relative z-10">
            Ipsam omnis iste totam, magni doloribus dicta doloremque ducimus nemo modi.
          </p>
        </header>
        <main className="flex flex-col lg:flex-row gap-12">
          <aside data-aos='fade-up' data-aos-delay='500' className="lg:w-2/5">
            <section className="bg-white rounded-2xl shadow-xl p-8 h-full">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Get In Touch
              </h2>
              <address className="space-y-6">
                {contectItems.map((item, index) => (
                  <article key={index} className="flex items-start">
                    <figure className="bg-pink-100 p-3 rounded-full mr-4 flex flex-shrink-0">
                      {item.icon}
                    </figure>
                    <div>
                      <h3 className="font-medium text-gray-800 mb-1">{item.title}</h3>
                      {item.content}
                    </div>
                  </article>
                ))}
              </address>
              <figure className="mt-8 rounded-xl overflow-hidden shadow-md">
                <img src={contactImg} alt="Contact"
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                  width={400}
                  height={200}
                  loading="lazy" />
              </figure>
            </section>
          </aside>
          <section data-aos='fade-up' data-aos-delay='600' className="lg:w-3/5">
            <div className="bg-white rounded-2xl shadow-xl p-8 h-full">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
              <form className="space-y-6">
                <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                      Full Name
                    </label>
                    <input type="text" name="name" id="name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      placeholder="Your name"
                      required />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                      Phone Number
                    </label>
                    <input type="tel" name="phone" id="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      placeholder="+44 XX XXX XXXX"
                      required />
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                    Email Address
                  </label>
                  <input type="text" name="email" id="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="your@email.com"
                    required />
                </div>
                <div>
                  <label htmlFor="service" className="block text-gray-700 font-medium mb-2">
                    Service Interested In
                  </label>
                  <select name="service" id="service"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="Your name"
                    required>
                      <option value="">Select a service</option>
                      {services.map((item, i) => (
                        <option key={i} value={item.value}>{item.label}</option>
                      ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                    Your Message
                  </label>
                  <textarea name="message" id="message" rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="Tell us about your concerns or question"
                    required />
                </div>
                <div>
                  <button type="submit" className="bg-pink-600 hover:bg-pink-700 text-white rounded-full px-8 py-3 transition shadow-lg w-full md:w-auto">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </section>
        </main>
        <figure data-aos='fade-up' data-aos-delay='600' className="mt-16 bg-white rounded-2xl shadow-xl overflow-hidden">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15855.611822363202!2d106.8060391!3d-6.5339392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c392749d0b63%3A0xfcb796d8fc837a19!2sBilqis%20Pandai%20Besi!5e0!3m2!1sid!2sid!4v1757910523325!5m2!1sid!2sid"
            width='100%'
            height='450'
            style={{border: 0}}
            allowFullScreen=''
            loading="lazy"
            title="Clinic Glamor"
            className="rounded-2xl"></iframe>
        </figure>
      </div>
    </article>
  )
}

export default Contact