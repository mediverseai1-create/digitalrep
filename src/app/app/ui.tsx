export const Msg = async ({ searchParams }: { searchParams: Promise<{ msg?: string }> }) => {
  const { msg } = await searchParams;
  return msg ? <p className="note" role="status">{msg.slice(0, 160)}</p> : null;
};
export const Delete = ({ action, table, id }: { action: (f: FormData) => Promise<void>; table: string; id: string }) => (
  <form action={action}><input type="hidden" name="table" value={table} /><input type="hidden" name="id" value={id} /><button className="ghost">Delete</button></form>
);
export const label = (s: string | null) => (s ? s.replace(/_/g, " ") : "not assessed");
export type Search = { searchParams: Promise<{ msg?: string; q?: string; outcome?: string }> };
