import { connection } from "next/server";
import { redirect } from "next/navigation";
import dayjs from "dayjs";

export default async function Home() {
  await connection();
  redirect(`/${dayjs().year()}`);
}
