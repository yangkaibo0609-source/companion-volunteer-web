import { volunteerMessages } from '../../data/investigationData'

export function VolunteerMessageWall() {
  return (
    <section className="volunteer-message-wall" aria-labelledby="volunteer-message-title">
      <header className="investigation-heading">
        <p className="summary-kicker">八位受访者留言</p>
        <h2 id="volunteer-message-title">在过去志愿服务中，您有过“真不想去了”或“想请假”的念头吗？</h2>
      </header>

      <div className="volunteer-message-list">
        {volunteerMessages.map((message, index) => (
          <article className="volunteer-message" key={message.id}>
            <img alt="" src={message.avatar} />
            <div className="volunteer-message__bubble">
              <span>{message.identity}</span>
              <p>{message.answer}</p>
            </div>
            <span className="volunteer-message__index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          </article>
        ))}
      </div>

      <section className="volunteer-interview-analysis review-blackboard" aria-labelledby="volunteer-interview-analysis-title">
        <h3 id="volunteer-interview-analysis-title">陪护现场，什么支持最有用？</h3>
        <p>在八位志愿者的访谈中，培训实用性平均为8.25分（8人），培训频率评价为7.43分（7人），现场督导为9.25分（8人），物资保障为8.69分（8人）。现场督导得分在8至10分之间，培训频率得分在6至9分之间。评分使用1至10分，分数越高代表评价越积极，缺失项留空。</p>
        <p>同样是陪伴，结束后的感受各有不同。V01说“愉悦”，把往返通勤也算在内，给疲惫感打了8分。V06形容自己“轻松愉悦”，疲惫感为1分。另有一人给出3至4分的区间，一人未给分，疲惫感沿用原始记录呈现。</p>
        <small>资料来源为项目组2026年4至5月访谈，主要在北京进行。评分按8位志愿者的原始自评各计一次，另访谈了1位机构负责人。部分陪伴对象为大龄青少年或成年人。</small>
      </section>
    </section>
  )
}
