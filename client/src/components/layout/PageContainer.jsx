function PageContainer({ children }) {
  return (
    <main
      className="
        w-full
        max-w-[1700px]
        mx-auto

        px-4
        sm:px-6
        lg:px-8
        xl:px-8
        pt-2
        lg:pt-4
        pb-8
      "
    >
      {children}
    </main>
  );
}

export default PageContainer;