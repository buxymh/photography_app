function PageContainer({ children }) {
  return (
    <main
      className="
        px-2
        pt-4
        pb-10
        max-w-[1700px]
        mx-auto
      "
    >
      {children}
    </main>
  );
}

export default PageContainer;