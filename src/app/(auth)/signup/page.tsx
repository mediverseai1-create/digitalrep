import AuthForm from "../AuthForm";
import { signup } from "../actions";

export default function Page({ searchParams }: { searchParams: Promise<{ msg?: string; plan?: string }> }) {
  return <AuthForm searchParams={searchParams} action={signup} title="Create your workspace" submit="Create account" fields={[["company","Company","text"],["email","Work email","email"],["password","Password (8+ characters)","password"]]} links={[["Already registered? Log in","/login"]]} />;
}
