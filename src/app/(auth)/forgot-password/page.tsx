import AuthForm from "../AuthForm";
import { forgot } from "../actions";

export default function Page({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  return <AuthForm searchParams={searchParams} action={forgot} title="Reset your password" submit="Send link" fields={[["email","Email","email"]]} links={[["Back to log in","/login"]]} />;
}
