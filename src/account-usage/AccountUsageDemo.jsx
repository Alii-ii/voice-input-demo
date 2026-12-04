import AccountUsage from './AccountUsage.jsx'
import accountUsageSource from './AccountUsage.jsx?raw'
import CopyComponentCodeBar from '../lib/CopyComponentCodeBar.jsx'
import { useMobileStage } from '../lib/useMobileStage.js'

export default function AccountUsageDemo() {
  const mobileStage = useMobileStage()
  return (
    <div className={mobileStage ? 'h-dvh overflow-hidden' : 'flex h-full flex-col'}>
      <main className={mobileStage ? 'grid h-full place-items-center overflow-visible bg-[#ededee]' : 'min-h-0 flex-1 overflow-auto bg-[#ededee]'} aria-label="账号与用量组件演示">
        <div className={mobileStage ? 'grid justify-items-center' : 'grid justify-items-center px-3 pb-6 pt-[max(326px,calc(50dvh+104px))]'}>
          <AccountUsage name="UserB5EEZA66GMAWW" accountId="421981591923474432" />
        </div>
      </main>
      {!mobileStage && <CopyComponentCodeBar source={accountUsageSource} filename="AccountUsage.jsx"
        format="React" contents="含组件 / 样式 / SVG 图标" />}
    </div>
  )
}
