import { useEffect } from "react";

interface SEOHeadProps {
  title?: string;
  description?: string;
}

const SEOHead = ({
  title = "Wholesale Vegetable & Fruit Supplier in Pune | Yashodeep Agro",
  description = "FSSAI-certified B2B supplier of fresh, graded vegetables, fruits, and pulses. Direct from our farmer network to hotels, cloud kitchens, and wholesalers in Pune. Morning delivery guaranteed.",
}: SEOHeadProps) => {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    }
  }, [title, description]);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "WholesaleStore",
    "name": "Yashodeep Agro",
    "description": "B2B wholesale supplier of fresh vegetables, fruits, and pulses in Pune.",
    "image": "https://yashodeep-agro.vercel.app/Logo_PNG.png",
    "@id": "https://yashodeep-agro.vercel.app",
    "url": "https://yashodeep-agro.vercel.app",
    "telephone": "+917559232799",
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Office No. 302, 3rd Floor, Suwas Building, Prabhat Road",
      "addressLocality": "Pune",
      "addressRegion": "Maharashtra",
      "postalCode": "411004",
      "addressCountry": "IN"
    },
    "areaServed": ["Pune"],
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 18.5167,
      "longitude": 73.8333
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "04:00",
      "closes": "22:00"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the minimum order quantity (MOQ) for wholesale vegetable and fruit delivery in Pune ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We cater to commercial food businesses of all sizes. While we specialize in bulk and recurring daily supply for hotels, restaurants, and cloud kitchens, our standard minimum order quantity (MOQ) starts at just ₹1,000 or 10 kg per delivery. For large-scale institutional buyers across Pune, we offer highly competitive, volume-based wholesale pricing."
        }
      },
      {
        "@type": "Question",
        "name": "Do you supply exotic vegetables, fresh herbs, and hydroponic greens to restaurants in Pune?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Yashodeep Agro is a trusted supplier of premium exotic produce and fresh herbs in Pune. We regularly source and deliver hydroponic greens, baby spinach, rocket leaves, avocados, zucchini, broccoli, colored capsicum, and fresh herbs like basil, parsley, and rosemary for fine-dining restaurants, cafes, and cloud kitchens."
        }
      },
      {
        "@type": "Question",
        "name": "What are your wholesale produce delivery timings for hotels and commercial kitchens?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We specialize in early morning 'Sakali Taza Mal' delivery. Our logistics team dispatches orders between 4:00 AM and 7:00 AM, ensuring that your commercial kitchen receives fresh, quality-checked vegetables and fruits well before your chefs begin their morning prep across all major hubs in Pune."
        }
      },
      {
        "@type": "Question",
        "name": "Do you supply bulk pulses, grains, and frozen products along with fresh vegetables and fruits?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. Yashodeep Agro is a complete, one-stop B2B procurement partner. Alongside our farm-fresh vegetables and fruits, we supply high-quality bulk pulses, grains, and frozen products to hotels, messes, and catering businesses, allowing you to streamline your supply chain with a single, FSSAI-certified partner."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://yashodeep-agro.vercel.app/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Wholesale Catalog",
        "item": "https://yashodeep-agro.vercel.app/products"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Commercial Services",
        "item": "https://yashodeep-agro.vercel.app/services"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
};

export default SEOHead;
