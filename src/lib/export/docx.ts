import { Document, Packer, Paragraph, HeadingLevel } from 'docx';

export async function buildDocx(title: string, sections: Array<{ heading: string; content: string }>) {
  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({ text: title, heading: HeadingLevel.TITLE }),
          ...sections.flatMap((s) => [
            new Paragraph({ text: s.heading, heading: HeadingLevel.HEADING_2 }),
            ...s.content.split('\n').filter(Boolean).map((line) => new Paragraph(line))
          ])
        ]
      }
    ]
  });
  return Packer.toBuffer(doc);
}
