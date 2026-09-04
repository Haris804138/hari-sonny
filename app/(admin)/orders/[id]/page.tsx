import OrderDetails from "./ClientPage";

export async function generateStaticParams() {
  return [
    { id: "50231" }, { id: "50230" }, { id: "50229" }, { id: "50228" },
    { id: "50227" }, { id: "50226" }, { id: "50225" }, { id: "50224" },
    { id: "50223" }, { id: "50222" }, { id: "50221" }, { id: "50220" },
    { id: "50219" }, { id: "50218" }, { id: "50217" }, { id: "50216" },
    { id: "50215" }, { id: "50214" }, { id: "50213" }, { id: "50212" },
    { id: "50211" }, { id: "50210" }, { id: "50209" }, { id: "50208" },
  ];
}

export default function Page() {
  return <OrderDetails />;
}
