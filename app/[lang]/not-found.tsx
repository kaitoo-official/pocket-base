import { Container } from "@/components/Container";
import { getLang } from "@/lib/i18n/lang";

export default async function NotFound() {
  const lang = await getLang();

  return (
    <Container as="main" className="py-24 text-center">
      <h1 className="text-2xl font-extrabold text-foreground">404</h1>
      <p className="mt-2 text-sm text-muted">
        {lang === "en" ? "This page could not be found." : "ページが見つかりませんでした。"}
      </p>
    </Container>
  );
}
