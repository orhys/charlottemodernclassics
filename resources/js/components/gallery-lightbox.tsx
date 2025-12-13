import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

import Zoom from 'yet-another-react-lightbox/plugins/zoom';

export type GallerySlide = {
    src: string;
    alt?: string;
    description?: string;
};

type Props = {
    open: boolean;
    index: number;
    slides: GallerySlide[];
    onClose: () => void;
    onIndexChange?: (nextIndex: number) => void;
};

export default function GalleryLightbox({
    open,
    index,
    slides,
    onClose,
    onIndexChange,
}: Props) {
    return (
        <Lightbox
            open={open}
            close={onClose}
            index={index}
            slides={slides.map((s) => ({
                src: s.src,
                alt: s.alt,
                description: s.description,
            }))}
            plugins={[Zoom]}
            carousel={{
                finite: slides.length <= 1, // no wraparound if 0/1 photo
            }}
            on={{
                view: ({ index: next }) => {
                    if (typeof onIndexChange === 'function')
                        onIndexChange(next);
                },
            }}
        />
    );
}
