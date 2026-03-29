export interface Document {
  id: number | string;
  title: string;
  department?: string;
  date?: string;
  pdfUrl?: string;
  description?: string;
  fileSize?: string;
}
