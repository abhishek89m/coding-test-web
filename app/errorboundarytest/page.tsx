export default function ErrorBoundaryTestPage() {
  if (process.env.E2E_ENABLE_ERROR_BOUNDARY_TEST !== "1") {
    return <main className="page">Error boundary test route is disabled.</main>;
  }

  throw new Error("Forced error boundary scenario");
}
