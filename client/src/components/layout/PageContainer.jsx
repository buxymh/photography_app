function PageContainer({ children }) {
  return (
    <main
      className="
        px-5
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