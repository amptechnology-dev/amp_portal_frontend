import Gallery from "../component/Gallery";
import { fetchJsonSafe } from "@/app/lib/api";

async function getData() {
  try {
    const officeData = await fetchJsonSafe(`${process.env.BACKLINK}/public/officeData`, {
      headers: {
        "x-api-key": process.env.API_KEY,
        "office-id": process.env.OFFICE,
      },
      next: {
        revalidate: 3000,
      },
    });
    const isActive = officeData?.data?.enabled_services?.includes("gallery");

    if (!isActive) return;

    return fetchJsonSafe(`${process.env.BACKLINK}/public/gallery`, {
      headers: {
        "x-api-key": process.env.API_KEY,
        "office-id": process.env.OFFICE,
      },
      cache: "no-store",
    });
  } catch (error) {
    console.error("Error:", error.message);
    return null;
  }
}

export default async function GallerySection() {
  const data = await getData();
  if (!data || data.data?.length === 0) return;

  return <Gallery data={data?.data} />;
}

export async function GallerySmall() {
  const data = await getData();
  if (!data || data.data?.length === 0) return;
  data.data = data?.data.slice(0, 32);
  return <Gallery data={data?.data} loadButton={data?.data?.length > 32} />;
}
