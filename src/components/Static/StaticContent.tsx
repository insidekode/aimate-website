import { menuType, staticType } from "@/lib/types";
import MainLayout from "../Layout/MainLayout";
import SeoData from "../Seo/SeoData";
import JsonLd from "../Seo/JsonLd";
import PortableContent from "../Richtext/PortableContent";
import { breadcrumbSchema } from "@/lib/structuredData";

const StaticContent = ({
  navData,
  footerData,
  staticData,
}: {
  navData: menuType;
  footerData: menuType;
  staticData: staticType;
}) => {
  const slug = staticData.slug?.current ?? "";
  return (
    <MainLayout navData={navData} footerData={footerData}>
      <SeoData
        seoTitle={staticData.seo?.title}
        seoDescription={staticData.seo?.description}
        metaImage={
          typeof staticData.seo?.image === "string"
            ? staticData.seo.image
            : undefined
        }
        url={`/${slug}`}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: staticData.heading || staticData.title, path: `/${slug}` },
        ])}
      />
      <article className="max-w-gutter mx-auto px-4 py-5">
        <h1 className="text-3xl md:text-5xl capitalize font-nohemi text-center mb-5">
          {staticData.heading}
        </h1>
        <PortableContent content={staticData.content} />
      </article>
    </MainLayout>
  );
};

export default StaticContent;
