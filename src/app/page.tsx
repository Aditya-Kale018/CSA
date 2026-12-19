import { getCachedDatabase } from "@/lib/store";
import { HomeExperience } from "@/components/home/HomeExperience";

export default async function HomePage() {
  const { db } = await getCachedDatabase();
  return <HomeExperience data={db} />;
}
