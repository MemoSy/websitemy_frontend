import SEO from "../components/SEO/SEO";
import ProjectTabs from "../components/UI/ProjectTabs";
import TestimonialsSection from "../components/UI/TestimonialsSection";
import ProcessTimeline from "../components/Home/sections/ProcessTimeline";
import { Helmet } from "react-helmet-async";

// Import Home Page Sections
import {
  HeroSection,
  ServicesSection,
  CurrentProjectsSection,
  FAQSection,
} from "../components/Home/sections";

// FAQ Data for Schema
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "ما هي تكلفة تصميم موقع إلكتروني؟",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "تبدأ أسعارنا من 300$ للمواقع الشخصية، و500$ للمتاجر الإلكترونية، و1000$ لتطبيقات الستارت أب، ويرتفع السعر حسب حجم المشروع وتفاصيله."
      }
    },
    {
      "@type": "Question",
      "name": "كم يستغرق تطوير موقع إلكتروني؟",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "يعتمد على حجم المشروع. الموقع التعريفي البسيط: 2-3 أسابيع، موقع الشركة المتوسط: 3-4 أسابيع، المتجر الإلكتروني: 4-6 أسابيع، التطبيق المخصص: 6-10 أسابيع."
      }
    },
    {
      "@type": "Question",
      "name": "هل تقدمون دعم فني بعد التسليم؟",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "نعم، نقدم شهراً كاملاً من الدعم الفني المجاني بعد التسليم، ونرد على استفساراتك بأسرع وقت."
      }
    },
    {
      "@type": "Question",
      "name": "ما هي التقنيات التي تستخدمونها؟",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "نستخدم أحدث التقنيات: React, Next.js, TypeScript, Node.js, NestJS, MongoDB, وغيرها من التقنيات الحديثة حسب متطلبات المشروع."
      }
    },
    {
      "@type": "Question",
      "name": "هل يمكنني طلب تعديلات بعد التسليم؟",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "بالتأكيد! نقدم مراجعات متعددة حتى الرضا التام، ونستمر في تقديم التعديلات خلال فترة الدعم الفني."
      }
    }
  ]
};

const HomeNew = () => {
  return (
    <>
      <SEO
        title="WebSiteMy | تصميم مواقع احترافية وتطوير متاجر إلكترونية"
        description="شركة WebSiteMy لتصميم وتطوير المواقع الإلكترونية والمتاجر الرقمية. نقدم حلول ويب متكاملة: تصميم احترافي، برمجة متقدمة، استضافة آمنة، ودعم فني سريع. أسعار تبدأ من 300$"
        keywords="تصميم مواقع, تطوير مواقع, متجر إلكتروني, برمجة مواقع, تصميم متاجر, شركة تصميم مواقع, أفضل شركة تطوير ويب, تصميم مواقع احترافية, WebSiteMy, موقع شخصي, تطبيق ستارت أب"
        url="/"
      />
      
      {/* FAQ Schema for Rich Results */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      {/* Shared navy base and design tokens (see .pd in index.css). */}
      <div className="pd">
      {/* Hero Section - الرئيسية  */}
      <HeroSection />

      {/* Services Section - قسم الخدمات */}
      <ServicesSection />

      {/* Portfolio - معرض الأعمال */}
      <ProjectTabs />

      {/* How We Work - scroll timeline */}
      <ProcessTimeline />

      {/* Current Projects Section - المشاريع الحالية */}
      <CurrentProjectsSection />

      {/* Programming Experts Testimonials - آراء خبراء البرمجة */}
      <TestimonialsSection />

      {/* FAQ Section - الأسئلة الشائعة */}
      <FAQSection />
      </div>
    </>
  );
};

export default HomeNew;