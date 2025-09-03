import img1 from 'src/assets/images/products/p1.jpg';
import img2 from 'src/assets/images/products/p2.jpg';
import img3 from 'src/assets/images/products/p3.jpg';
import img4 from 'src/assets/images/products/p15.jpg';
import img5 from 'src/assets/images/products/p13.jpg';
import img6 from 'src/assets/images/products/p14.jpg';
import img7 from 'src/assets/images/products/p7.jpg';

interface DataType {
  id: number;
  imgPath: string;
}

const SliderData: DataType[] = [
  {
    imgPath: img1,
    id: 1,
  },
  {
    imgPath: img2,
    id: 2,
  },
  {
    imgPath: img3,
    id: 3,
  },
  {
    imgPath: img4,
    id: 4,
  },
  {
    imgPath: img5,
    id: 5,
  },
  {
    imgPath: img6,
    id: 6,
  },
  {
    imgPath: img7,
    id: 7,
  },
];

export default SliderData;
