import React from 'react';

const ContactElement = () => {
    return (
        <div>
              <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-3xl p-8">
        <h2 className="text-3xl font-semibold mb-6 text-center">Contact Us</h2>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <h3 className="font-semibold text-lg mb-2">Email</h3>
            <p className="text-gray-700">maimunamumu7@gmail.com</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <h3 className="font-semibold text-lg mb-2">Phone</h3>
            <p className="text-gray-700">+880 1610 9778 67</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <h3 className="font-semibold text-lg mb-2">Address</h3>
            <p className="text-gray-700">123 Street Name, City, Bangladesh</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <h3 className="font-semibold text-lg mb-2">Working Hours</h3>
            <p className="text-gray-700">Mon - Fri: 9:00 AM - 6:00 PM</p>
          </div>
        </div>

        {/* Map placeholder */}
       <div className="w-full h-64 md:h-96 rounded-lg overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4274.058541826937!2d90.40629008563207!3d23.779203772572227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c709957ed997%3A0x242bac45778271fc!2sMohakhali%20TB%20Gate%20Mosque!5e0!3m2!1sen!2sbd!4v1762874654868!5m2!1sen!2sbd"
            style={{ border: 0 }}
            className="w-full h-full"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mohakhali TB Gate Mosque"
          ></iframe>
        </div>
      </div>
    </div>
        </div>
    );
};

export default ContactElement;