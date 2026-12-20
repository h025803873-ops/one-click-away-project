import { Pipe, PipeTransform } from '@angular/core';

// תו בלתי נראה שמכריח כיוון משמאל לימין (Left-to-Right Mark)
const LRM = '\u200E';

// הופך נתיב כמו "מסמכים/סיכום_1.docx" לנתיב Windows: C:\Users\student_04\מסמכים\סיכום_1.docx
// אחרי כל מילה בעברית מוסיפים LRM, כדי שהדפדפן לא יהפוך את הסדר של התיקיות והמספרים
@Pipe({ name: 'windowsPath' })
export class WindowsPathPipe implements PipeTransform {
  transform(path: string, withRoot = true): string {
    const parts = path.split('/');
    const full = withRoot ? ['C:', 'Users', 'student_04', ...parts] : parts;
    return full
      .join('\\')
      .replace(/([\u0590-\u05FF]+)/g, '$1' + LRM);
  }
}