import { redirect } from "next/navigation";
import dayjs from "dayjs";  

export default function Home() {
  redirect(`/${dayjs().year()}`);
}
