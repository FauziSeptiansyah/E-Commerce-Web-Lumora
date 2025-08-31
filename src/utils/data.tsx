// Image Imports
import brandlogo from "../assets/image/BrandLumora-Black.png";
import brandlogo2 from "../assets/image/BrandLumora-Black-2.png";

import banner1 from "../assets/image/MainBanner.jpg";
import banner2 from "../assets/image/SeccondBanner.jpg";
import banner3 from "../assets/image/ThirdBanner.jpg";

import product1 from "../assets/image/Product1.jpg";
import product2 from "../assets/image/Product2.jpg";
import product3 from "../assets/image/Product3.jpg";
import product4 from "../assets/image/Product4.jpg";
import product5 from "../assets/image/Product5.jpg";
import product6 from "../assets/image/Product6.jpg";
import product7 from "../assets/image/Product7.jpg";
import product8 from "../assets/image/Product8.jpg";

import hover1 from "../assets/image/Hover1.jpg";
import hover2 from "../assets/image/Hover2.jpg";
import hover3 from "../assets/image/Hover3.jpg";
import hover4 from "../assets/image/Hover4.jpg";
import hover5 from "../assets/image/Hover5.jpg";
import hover6 from "../assets/image/Hover6.jpg";
import hover7 from "../assets/image/Hover7.jpg";
import hover8 from "../assets/image/Hover8.jpg";

import campaign1 from "../assets/image/Campaign1.jpg";
import campaign2 from "../assets/image/Campaign2.jpg";
import campaign3 from "../assets/image/Campaign3.jpg";
import campaign4 from "../assets/image/Campaign4.jpg";

import collection1 from "../assets/image/Collection1.jpg";
import collection2 from "../assets/image/Collection2.jpg";
import collection3 from "../assets/image/Collection3.jpg";
import collection4 from "../assets/image/Collection4.jpg";
import collection5 from "../assets/image/Collection5.jpg";
import collection6 from "../assets/image/Collection6.jpg";

import store1 from "../assets/image/Store1.jpg";
import store2 from "../assets/image/Store2.jpg";
import store3 from "../assets/image/Store3.jpg";
import store4 from "../assets/image/Store4.jpg";

export interface IBrandLogo {
  id: number;
  image: string;
}

export interface IBanner {
  id: number;
  image: string;
}

export interface IProduct {
  id: number;
  image: string;
  image2: string;
  name: string;
  price: number;
  weight: number;
  discount: number;
  stock: number;
  detail: string;
  color: string;
  size: string;
}

export interface ICampaign {
  id: number;
  image: string;
  title: string;
  description: string;
}

export interface ICollection {
  id: number;
  image: string;
  title: string;
}

export interface IStore {
  id: number;
  image: string;
  title: string;
  location: string;
  address: string;
  phone: string;
  hours: string[];
}

export interface IAbout {
  id: number;
  image: string;
  image2: string;
  description: string[];
  brand: string;
  tagline: string;
}

export interface IPrivacyPolicy {
  title: string;
  sections: {
    heading: string;
    content: string[];
  }[];
}
export interface ITermsOfService {
  title: string;
  sections: {
    heading: string;
    content: string[];
  }[];
}

// Data Arrays
export const brand: IBrandLogo[] = [
  { id: 1, image: brandlogo },
  { id: 2, image: brandlogo2 },
];

export const banner: IBanner[] = [
  { id: 1, image: banner1 },
  { id: 2, image: banner2 },
  { id: 3, image: banner3 },
];

export const product: IProduct[] = [
  {
    id: 1,
    image: product1,
    image2: hover1,
    name: "Lorem Ipsum 1",
    price: 250000,
    weight: 300,
    discount: 45,
    stock: 10,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 2,
    image: product2,
    image2: hover2,
    name: "Lorem Ipsum 2",
    price: 250000,
    weight: 300,
    discount: 45,
    stock: 0,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 3,
    image: product3,
    image2: hover3,
    name: "Lorem Ipsum 3",
    price: 250000,
    weight: 300,
    discount: 45,
    stock: 10,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 4,
    image: product4,
    image2: hover4,
    name: "Lorem Ipsum 4",
    price: 250000,
    weight: 300,
    discount: 45,
    stock: 10,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 5,
    image: product5,
    image2: hover5,
    name: "Lorem Ipsum 5",
    price: 250000,
    weight: 300,
    discount: 45,
    stock: 10,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 6,
    image: product6,
    image2: hover6,
    name: "Lorem Ipsum 6",
    price: 250000,
    weight: 300,
    discount: 45,
    stock: 10,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 7,
    image: product7,
    image2: hover7,
    name: "Lorem Ipsum 7",
    price: 250000,
    weight: 300,
    discount: 45,
    stock: 10,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
  {
    id: 8,
    image: product8,
    image2: hover8,
    name: "Lorem Ipsum 8",
    price: 250000,
    weight: 300,
    discount: 45,
    stock: 10,
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    color: "Black",
    size: "S",
  },
];

export const campaign: ICampaign[] = [
  {
    id: 1,
    image: campaign1,
    title: "Lorem Ipsum 1",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  },
  {
    id: 2,
    image: campaign2,
    title: "Lorem Ipsum 2",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  },
  {
    id: 3,
    image: campaign3,
    title: "Lorem Ipsum 3",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  },
  {
    id: 4,
    image: campaign4,
    title: "Lorem Ipsum 4",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  },
];

export const collection: ICollection[] = [
  { id: 1, image: collection1, title: "Lorem Ipsum 1" },
  { id: 2, image: collection2, title: "Lorem Ipsum 2" },
  { id: 3, image: collection3, title: "Lorem Ipsum 3" },
  { id: 4, image: collection4, title: "Lorem Ipsum 4" },
  { id: 5, image: collection5, title: "Lorem Ipsum 5" },
  { id: 6, image: collection6, title: "Lorem Ipsum 6" },
];

export const store: IStore[] = [
  {
    id: 1,
    image: store1,
    title: "GRAND INDONESIA | JAKARTA",
    location: "Grand Indonesia Shopping Town",
    address:
      "West Mall, Level 2, Unit 22-23, Jl. M.H. Thamrin No.1, Jakarta Pusat 10310",
    phone: "+62 21 310 2234",
    hours: [
      "Mon – Sat | 10:00 AM – 10:00 PM",
      "Sun       | 10:00 AM – 09:00 PM",
    ],
  },
  {
    id: 2,
    image: store2,
    title: "GRAND INDONESIA | JAKARTA",
    location: "Grand Indonesia Shopping Town",
    address:
      "West Mall, Level 2, Unit 22-23, Jl. M.H. Thamrin No.1, Jakarta Pusat 10310",
    phone: "+62 21 310 2234",
    hours: [
      "Mon – Sat | 10:00 AM – 10:00 PM",
      "Sun       | 10:00 AM – 09:00 PM",
    ],
  },
  {
    id: 3,
    image: store3,
    title: "GRAND INDONESIA | JAKARTA",
    location: "Grand Indonesia Shopping Town",
    address:
      "West Mall, Level 2, Unit 22-23, Jl. M.H. Thamrin No.1, Jakarta Pusat 10310",
    phone: "+62 21 310 2234",
    hours: [
      "Mon – Sat | 10:00 AM – 10:00 PM",
      "Sun       | 10:00 AM – 09:00 PM",
    ],
  },
  {
    id: 4,
    image: store4,
    title: "GRAND INDONESIA | JAKARTA",
    location: "Grand Indonesia Shopping Town",
    address:
      "West Mall, Level 2, Unit 22-23, Jl. M.H. Thamrin No.1, Jakarta Pusat 10310",
    phone: "+62 21 310 2234",
    hours: [
      "Mon – Sat | 10:00 AM – 10:00 PM",
      "Sun       | 10:00 AM – 09:00 PM",
    ],
  },
];

export const about: IAbout = {
  id: 1,
  image: store1,
  image2: store2,
  description: [
    "LUMORA is a contemporary fashion label that celebrates the essence of modern femininity through timeless silhouettes, understated elegance, and purposeful design. Each collection is crafted to empower women who express their strength through simplicity and refinement.",
    "At the heart of Lumora lies a philosophy of inner radiance—where light becomes a symbol of confidence, clarity, and graceful presence. Drawing inspiration from natural light, minimalism, and architectural balance, Lumora blends soft structures and clean lines to create pieces that feel as effortless as they are empowering.",
    "Founded in Jakarta in 2024, Lumora was born from a vision to redefine elegance for the modern era. The brand was created by a collective of creatives who believe that fashion should not only be beautiful, but also meaningful and enduring.",
    "The journey began with a fascination for clean aesthetics and the belief that less can indeed be more. From carefully sourced fabrics to thoughtful construction, Lumora’s collections are designed with longevity and intention—reflecting a quiet yet impactful approach to style.",
  ],
  brand: brandlogo,
  tagline: "WHERE LIGHT MEET STYLE",
};

export const privacyPolicy: IPrivacyPolicy = {
  title: "Privacy Policy",
  sections: [
    {
      heading: "1. Information We Collect",
      content: [
        "We collect information that you provide to us directly, such as when you create an account, update your profile, or make a purchase.",
        "We may also collect information automatically through cookies, log files, and analytics tools.",
      ],
    },
    {
      heading: "2. How We Use Your Information",
      content: [
        "To provide, maintain, and improve our services.",
        "To communicate with you about updates, promotions, and important notices.",
      ],
    },
    {
      heading: "3. Sharing of Information",
      content: [
        "We do not sell your personal data to third parties.",
        "We may share information with trusted partners who assist in operating our services, under confidentiality agreements.",
      ],
    },
    {
      heading: "4. Your Rights",
      content: [
        "You have the right to access, update, or delete your personal data.",
        "You may opt out of receiving promotional communications from us.",
      ],
    },
    {
      heading: "5. Security",
      content: [
        "We implement reasonable security measures to protect your data.",
        "However, no method of transmission over the Internet is 100% secure.",
      ],
    },
    {
      heading: "6. Changes to This Policy",
      content: [
        "We may update this Privacy Policy from time to time.",
        "We encourage you to review this page periodically.",
      ],
    },
    {
      heading: "7. Contact Us",
      content: [
        "If you have any questions or concerns, please contact us at privacy@lumora.com.",
      ],
    },
  ],
};

export const termsOfService: ITermsOfService = {
  title: "Terms of Service",
  sections: [
    {
      heading: "Terms & Conditions",
      content: [
        'This website and its e-commerce platform are owned and operated by Lumora Fashion Design Studio (hereinafter referred to as "LUMORA"). All information, products, and services offered are intended solely for personal, non-commercial use.',
        "By accessing this website, you agree to the following terms and conditions. If you do not agree, you should refrain from using this site.",
      ],
    },
    {
      heading: "Acceptance of Your Order",
      content: [
        "The presentation of items on our website does not constitute a binding offer to sell. By placing an order, you are making an offer to purchase the product(s).",
        "We are under no obligation to accept your order unless the items are available, in stock, and correctly priced.",
        "If one or more items are unavailable, delayed, or priced differently from what was indicated at the time of purchase, we will attempt to contact you using the email address provided. If you do not respond, we may process the rest of your order.",
      ],
    },
    {
      heading: "Delivery & Shipping",
      content: [
        "We aim to deliver your items in perfect condition and as quickly as possible. Orders are shipped via reputable courier services (e.g., JNE, SiCepat, or DHL for international orders). All shipments are insured until delivered.",
        "If you have not received a tracking email, please contact us for assistance. Shipping information, including recipient’s name, address, and contact number, is stored for delivery purposes only.",
        "Orders are usually dispatched within 5–7 business days depending on stock availability, address verification, location, and courier service. For international deliveries, additional time may be required.",
        "International shipments may be subject to Delivery Duties Unpaid (DDU). Any import taxes or duties are the responsibility of the customer.",
        "If delivery is refused or the recipient is unreachable after reasonable attempts, the package will be returned to LUMORA, and the customer will be charged for any duties and return shipping costs.",
        "Free shipping may be offered for specific regions (e.g., within Indonesia). International shipping fees will be calculated and displayed at checkout.",
      ],
    },
    {
      heading: "Terms of Exchange, Refund & Returns",
      content: [
        "Customer satisfaction is our priority. We encourage customers to check our Size Guide before purchasing.",
        "If your item does not fit, you may request an exchange or return within 14 days of receiving the order. Please contact support@lumora.co.id and include your Order ID and return reason.",
        "Returns without official authorization will not be accepted.",
        "If the desired size is unavailable, we will either offer a store credit (valid for 6 months) or a refund, based on your preference.",
        "Returned items must meet the following conditions:",
        "- Items must be unused, unwashed, and untampered",
        "- Original packaging and tags must be intact",
        "- Sale or promotional items are not eligible for return or refund",
        "If returned items do not meet these conditions, they will be sent back to the customer. We recommend using a trackable shipping method and retaining proof of postage, as we are not responsible for items lost during return transit.",
        "Refunds will be processed to the original payment method within 15–30 business days after approval.",
      ],
    },
    {
      heading: "Damaged Goods",
      content: [
        "All items are checked before shipping. However, if you receive a damaged item, contact us at support@lumora.co.id within 2 business days of receipt with your Order Number, a description of the issue, and a photo of the damage.",
        "Once verified, we will arrange return shipping and either:",
        "- Ship a replacement item at no extra charge",
        "- Issue a store credit or refund if the item is unavailable",
      ],
    },
    {
      heading: "Order Cancellation Policy",
      content: [
        "Orders may be cancelled within 24 hours of purchase for a full refund. After this period, cancellations will not be accepted as the order may have been processed.",
      ],
    },
    {
      heading: "Store Credit Terms",
      content: [
        "If exchange is not possible, store credit may be issued with the following conditions:",
        "- Valid for purchases at www.lumora.co.id only",
        "- Non-transferable and cannot be exchanged for cash",
        "- Can be used to purchase gift cards (if available)",
        "- If a purchase exceeds the store credit amount, the difference must be paid using another method",
        "You can view your store credit balance by logging into your LUMORA account.",
      ],
    },
    {
      heading: "Payment Methods",
      content: [
        "We accept major credit and debit cards via secure payment providers. Payments are processed in Indonesian Rupiah (IDR). At this time, we do not accept:",
        "- Cash on delivery",
        "- Bank transfers",
        "- Checks",
        "All credit/debit cardholders are subject to verification and authorization. We may require that your shipping and billing address match for your first order, as a fraud prevention measure.",
      ],
    },
    {
      heading: "The Website",
      content: [
        "While LUMORA uses security measures to ensure safe browsing, we do not guarantee that the Website will always be error-free, uninterrupted, or virus-free. Use of the Website is at your own risk.",
        "We reserve the right to change or remove products, information, or features without prior notice.",
      ],
    },
    {
      heading: "Notices",
      content: [
        "- Prices and currencies shown at checkout will match the final transaction receipt",
        "- Users under the age of 18 are not permitted to register or purchase from this website",
        "- Cardholders should retain transaction records and copies of LUMORA’s policies",
        "- Users are responsible for maintaining the confidentiality of their account login details",
      ],
    },
    {
      heading: "Liability & Indemnity",
      content: [
        "Except where required by law, LUMORA is not liable for any loss or damage arising from use of the Website or from delayed/missing orders due to events beyond our control.",
        "By using this website, you agree to indemnify LUMORA and its team from any liabilities, costs, or legal claims resulting from your breach of these Terms.",
      ],
    },
    {
      heading: "Jurisdiction",
      content: [
        "This Website is operated from Indonesia. These Terms & Conditions shall be governed by the laws of the Republic of Indonesia. Any disputes arising will be settled in the courts of Indonesia.",
      ],
    },
    {
      heading: "Copyright Notice",
      content: [
        "All content on this website, including text, images, designs, logos, and other materials, is the property of LUMORA and protected under copyright law.",
        "Use of this content for commercial purposes without written consent is strictly prohibited.",
      ],
    },
    {
      heading: "General Terms",
      content: [
        "We may revise these Terms at any time. Continued use of the Website after changes implies acceptance of the updated Terms. Please review this page regularly.",
      ],
    },
    {
      heading: "Contact Details",
      content: [
        "For questions or concerns not covered above, you may contact us via:",
        "Lumora Fashion Design Studio",
        "SCBD Lot 8, District 8 Tower B – 10th Floor, Unit 1007, Jl. Jend. Sudirman Kav. 52-53, 12910 Jakarta, Indonesia",
        "+62 21 5799 4567",
        "support@lumora.co.id",
        "Working Hours: Monday–Saturday, 10:00 AM – 7:00 PM. Closed on Sundays and public holidays.",
      ],
    },
  ],
};
