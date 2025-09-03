interface PerformerType {
  id: string;
  imgsrc: string;
  name: string;
  post: string;
  pname: string;
  status: string;
  budget: string;
}
import user7 from 'src/assets/images/profile/user-7.jpg';
import user2 from 'src/assets/images/profile/user-2.jpg';
import user6 from 'src/assets/images/profile/user-6.jpg';
import user4 from 'src/assets/images/profile/user-4.jpg';

const ProjectsTableData: PerformerType[] = [
  {
    id: '1',
    imgsrc: user7,
    name: 'Sunil Joshi',
    post: 'Web Designer',
    pname: 'Digital Agency',
    status: 'Low',
    budget: '3.9',
  },
  {
    id: '2',
    imgsrc: user2,
    name: 'John Deo',
    post: 'Web Developer',
    pname: 'Real Homes',
    status: 'Medium',
    budget: '23.9',
  },
  {
    id: '3',
    imgsrc: user6,
    name: 'Nirav Joshi',
    post: 'Web Manager',
    pname: 'MedicalPro Theme',
    status: 'High',
    budget: '12.9',
  },
  {
    id: '4',
    imgsrc: user4,
    name: 'Yuvraj Sheth',
    post: 'Project Manager',
    pname: 'Elite Admin',
    status: 'Very High',
    budget: '10.9',
  },
  // {
  //   id: "5",
  //   imgsrc: "/images/profile/user-5.jpg",
  //   name: "Micheal Doe",
  //   post: "Content Writer",
  //   pname: "Helping Hands",
  //   status: "High",
  //   budget: "12.9",
  // },
];

export default ProjectsTableData;
