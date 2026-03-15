import { createMeetingTask } from '@/actions/task-actions';
import { Button, Card, Input, TextArea } from '@/components/ui';

export default function MeetingNewPage() {
  return <Card title="新建会议纪要任务"><form action={createMeetingTask} className="grid gap-3 md:grid-cols-2">
    <div className="md:col-span-2"><Input name="title" placeholder="任务名称" required/></div>
    <Input name="meetingName" placeholder="会议名称" required/>
    <Input name="meetingTime" placeholder="会议时间" required/>
    <Input name="location" placeholder="会议地点" required/>
    <Input name="host" placeholder="主持人" required/>
    <Input name="attendees" placeholder="参会人员" required/>
    <Input name="summaryType" placeholder="纪要类型" required/>
    <div className="md:col-span-2"><TextArea name="rawTranscript" placeholder="会议原始记录" required/></div>
    <div className="md:col-span-2"><TextArea name="notes" placeholder="补充说明"/></div>
    <Button className="md:col-span-2">生成会议纪要</Button>
  </form></Card>;
}
