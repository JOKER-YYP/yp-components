import { Button } from 'yp-react'

export function App() {
  return (
    <div className="page yp-reset">
      <h1>yp-react (React)</h1>
      <p>对标 antd：npm i yp-react</p>
      <div className="row">
        <Button theme="primary">主要</Button>
        <Button variant="outline">描边</Button>
        <Button variant="dashed">虚框</Button>
        <Button variant="text">文字</Button>
        <Button theme="primary" loading>
          加载
        </Button>
        <Button theme="danger" disabled>
          禁用
        </Button>
        <Button theme="primary" shape="round">
          圆角
        </Button>
        <Button theme="primary" shape="circle" icon={<span>+</span>} />
      </div>
      <style>{`
        .page { padding: 32px; }
        .row { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 16px; }
      `}</style>
    </div>
  )
}
