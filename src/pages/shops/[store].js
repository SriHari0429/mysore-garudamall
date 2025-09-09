import { useRouter } from "next/router";
import StoreContent from "../../components/StoreContent";

export default function StorePage() {
  const router = useRouter();
  const { store } = router.query; // gets store name from URL

  if (!store) return null; // wait for router to be ready

  return <StoreContent storeName={store} />;
}
