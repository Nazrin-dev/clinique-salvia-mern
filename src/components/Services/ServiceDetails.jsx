import React from 'react';
import { useParams } from 'react-router-dom';

const serviceData = {
  urology: {
    title: 'Urology',
    content: 'Urology is the medical specialty that deals with diseases of the urinary tract and male reproductive organs.',
    image: 'https://html.awaikenthemes.com/dispnsary/images/service-img-1.jpg',
  },
  neurology: {
    title: 'Neurology',
    content: 'Neurology focuses on the diagnosis and treatment of brain, spine, and nervous system disorders.',
    image: 'https://html.awaikenthemes.com/dispnsary/images/service-img-2.jpg',
  },
  'eye-care': {
    title: 'Eye Care',
    content: 'Eye Care provides treatments for vision problems, eye diseases, and general eye health.',
    image: 'https://html.awaikenthemes.com/dispnsary/images/service-img-3.jpg',
  },
};

const ServiceDetails = () => {
  const { serviceId } = useParams();
  const service = serviceData[serviceId];

  if (!service) {
    return <div className="text-center mt-20 text-red-500">Service not found </div>;
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left space-y-6">
      <h1 className="text-3xl md:text-4xl font-bold text-indigo-800">{service.title}</h1>
      <img src={service.image} alt={service.title} className="rounded-xl h-64 md:h-72 w-full object-cover" />
      <p className="text-gray-700 text-lg">{service.content}</p>
    </div>
  );
};

export default ServiceDetails;
