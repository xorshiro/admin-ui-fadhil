/* eslint-disable react/prop-types */
const TemplateCenter = ({ children }) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-01">
      <div className="w-full max-w-md">{children}</div>
    </main>
  );
};

export default TemplateCenter;
