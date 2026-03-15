import { createSpeechTask } from '@/actions/task-actions';
import { Button, Card, Input, TextArea } from '@/components/ui';

const reqs = ['强调政治站位','强调业务数据','强调案例支撑','强调文化表达','强调朗读感','避免 AI 味'];

export default function SpeechNewPage() {
  return <Card title="新建讲话稿任务"><form action={createSpeechTask} className="grid gap-3 md:grid-cols-2">
    <div className="md:col-span-2"><Input name="title" placeholder="任务名称" required/></div>
    <Input name="speechType" placeholder="稿件类型" required/>
    <Input name="scenario" placeholder="使用场景" required/>
    <Input name="audience" placeholder="讲话对象" required/>
    <Input name="duration" placeholder="时长/字数" required/>
    <Input name="tone" placeholder="整体调性" required/>
    <div className="md:col-span-2 text-sm">{reqs.map(r=><label key={r} className="mr-4 inline-flex items-center gap-1"><input type="checkbox" name="requirements" value={r}/>{r}</label>)}</div>
    <div className="md:col-span-2"><Input name="bannedWords" placeholder="禁用表达"/></div>
    <div className="md:col-span-2"><TextArea name="sourceText" placeholder="原始材料" required/></div>
    <div className="md:col-span-2"><TextArea name="notes" placeholder="补充说明"/></div>
    <Button className="md:col-span-2">生成讲话稿</Button>
  </form></Card>;
}
