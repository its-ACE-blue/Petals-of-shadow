
import { PresentationData, SlideTheme } from '../types';

declare const PptxGenJS: any;
declare const jspdf: any;
declare const html2canvas: any;

export const exportToPpt = async (data: PresentationData, theme: SlideTheme) => {
  const pptx = new PptxGenJS();
  
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'Petals of Shadow AI';
  pptx.title = data.topic;

  for (const slide of data.slides) {
    const s = pptx.addSlide();
    s.background = { fill: theme.colors.background.replace('#', '') };

    // Common Footer
    s.addText(`PETALS OF SHADOW | ${data.topic.toUpperCase()}`, {
      x: '5%', y: '94%', w: '90%',
      fontSize: 7, color: '888888',
      align: 'right', bold: true
    });

    if (slide.imageUrl) {
        try {
            // Placeholder for image handling - PptxGenJS requires base64 or URL
            // In a real environment we'd fetch the image, but for now we use the URL directly
            // which PptxGenJS supports.
        } catch (e) {}
    }

    switch (slide.layoutType) {
      case 'TITLE':
        if (slide.imageUrl) {
            s.addImage({ path: slide.imageUrl, x: 0, y: 0, w: '100%', h: '100%', opacity: 30 });
        }
        s.addText(slide.title, {
          x: '10%', y: '35%', w: '80%', h: 1.5,
          fontSize: 48, bold: true, color: 'FFFFFF',
          align: 'center', fontFace: 'Plus Jakarta Sans'
        });
        s.addText(slide.content[0] || '', {
          x: '10%', y: '55%', w: '80%',
          fontSize: 18, color: 'CCCCCC',
          align: 'center', italic: true
        });
        break;

      case 'SECTION_HEADER':
        s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.1, h: '100%', fill: { color: '7c3aed' } });
        s.addText(slide.title, {
          x: '10%', y: '40%', w: '80%',
          fontSize: 54, bold: true, color: 'FFFFFF',
          align: 'left'
        });
        break;

      case 'TWO_COLUMN':
        s.addText(slide.title, {
          x: '5%', y: '10%', w: '90%', h: 1,
          fontSize: 32, bold: true, color: 'FFFFFF'
        });
        const midPoint = Math.ceil(slide.content.length / 2);
        s.addText(slide.content.slice(0, midPoint).join('\n\n'), {
          x: '5%', y: '25%', w: '42.5%', h: '60%',
          fontSize: 14, color: 'DDDDDD',
          bullet: true
        });
        if (slide.imageUrl) {
            s.addImage({ path: slide.imageUrl, x: '52.5%', y: '25%', w: '42.5%', h: '50%', rounding: true });
        }
        break;

      default:
        s.addText(slide.title, {
          x: '5%', y: '8%', w: '90%', h: 1,
          fontSize: 28, bold: true, color: 'FFFFFF'
        });
        s.addText(slide.content.join('\n\n'), {
          x: '5%', y: '25%', w: '55%', h: '60%',
          fontSize: 14, color: 'DDDDDD',
          bullet: true, lineSpacing: 24
        });
        if (slide.imageUrl) {
            s.addImage({ path: slide.imageUrl, x: '65%', y: '25%', w: '30%', h: '60%', rounding: true });
        }
        break;
    }
  }

  pptx.writeFile({ fileName: `${data.topic.replace(/\s+/g, '_')}_PetalsShadow.pptx` });
};

export const exportToPdf = async (containerId: string, topic: string) => {
  const { jsPDF } = jspdf;
  const doc = new jsPDF('l', 'mm', 'a4');
  const slides = document.querySelectorAll(`[id^="${containerId}-slide-"]`);
  
  for (let i = 0; i < slides.length; i++) {
    const slide = slides[i] as HTMLElement;
    const canvas = await html2canvas(slide, { 
      scale: 2, 
      useCORS: true, 
      backgroundColor: '#000000' 
    });
    const imgData = canvas.toDataURL('image/jpeg', 0.9);
    
    if (i > 0) doc.addPage();
    doc.addImage(imgData, 'JPEG', 0, 0, 297, 210);
  }
  
  doc.save(`${topic.replace(/\s+/g, '_')}_PetalsShadow.pdf`);
};
