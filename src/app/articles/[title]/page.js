export default async function page({ params }) {
  const { title } = await params;

  return <div>Hello {title}</div>;
}
