interface CustomHeaderProps {
  title: string;
  subtitle: string;
}

export const CustomHeader = ({ title, subtitle }: CustomHeaderProps) => {
  return (
    <div className="content-header">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
};
