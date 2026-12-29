/** 给业务页加一个统一的外层，手机版正文字号规则见 globals.css 的 .svc-page */
export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <div className="svc-page">{children}</div>;
}
