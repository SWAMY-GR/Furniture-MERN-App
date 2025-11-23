const products = [
  {
    id: 1,
    Name: "Comfort Haven Sofa",
    category: "Sofa",
    description:
      " Sink into the plush cushions of the Comfort Haven Sofa and experience unparalleled comfort and relaxation in style. ",
    price: 332000,
    discount: false,
    sale: 166000,
    rate: 4.5,
    imageLink:
      "https://res.cloudinary.com/drkevmgk2/image/upload/v1689550186/FurniProApp/Products/sofa/sofa_d2bhdd.png",
    count: 12,
    sold: 20,
    tags: "Chair , Sofa , Single Sofa",
    reviews: 15,
    comments: [
      {
        Name: "Olivia",
        Email: "",
        date: "6/3/2023",
        Comment: " The epitome of relaxation and unwavering comfort.",
      },
      {
        Name: "JamesAbigail",
        Email: "",
        date: "6/19/2023",
        Comment: " Experience pure bliss as you sink into its plush embrace.",
      },
      {
        Name: "Grace",
        Email: "",
        date: "7/13/2023",
        Comment: " Your perfect companion for cozy evenings and lazy weekends.",
      },
      {
        Name: "Joseph",
        Email: "",
        date: "7/1/2023",
        Comment: "A haven of comfort that welcomes you with open arms.",
      },
      {
        Name: "Liam",
        Email: "",
        date: "7/13/2023",
        Comment: " Your perfect companion for cozy evenings and lazy weekends.",
      },
    ],
  },
  {
    id: 2,
    Name: "Retreat Chair",
    category: "Chairs",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elite. Sequi, perferendis beatae asperiores.",
    price: 664000,
    discount: true,
    sale: 498000,
    rate: 3,
    imageLink:
      "https://res.cloudinary.com/drkevmgk2/image/upload/v1689589703/FurniProApp/Products/Chairs/chair_hjsggc.png",
    count: 22,
    sold: 16,
    tags: "Chair , Sofa , ArmChair",
    reviews: 13,
    comments: [
      {
        Name: "Scarlett",
        Email: "",
        date: "7/13/2023",
        Comment:
          "Embrace elegance and comfort in this timeless seating masterpiece.",
      },
    ],
  },
  {
    id: 3,
    Name: "Comfort Commode",
    category: "Commodes",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elite. Sequi, perferendis beatae asperiores.",
    price: 996000,
    discount: false,
    sale: 664000,
    rate: 5,
    imageLink:
      "https://res.cloudinary.com/drkevmgk2/image/upload/v1689642242/FurniProApp/Products/Commodes/dresser-g35b8b9956_1280_kdshwz.png",
    count: 11,
    sold: 8,
    tags: "Commode , wooden Commode , single Comode",
    reviews: 12,
    comments: [
      {
        Name: "Elizabeth",
        Email: "",
        date: "4/3/2023",
        Comment:
          " Experience comfort and efficiency with this reliable bathroom fixture.",
      },
    ],
  },
  {
    id: 4,
    Name: "Cozy Dresser",
    category: "Dressers",
    description:
      "Transform your bedroom into a serene retreat with this stylish and spacious dresser, providing ample storage and tranquility.",
    price: 1328000,
    discount: true,
    sale: 332000,
    rate: 3.5,
    imageLink:
      "https://res.cloudinary.com/drkevmgk2/image/upload/v1689644197/FurniProApp/Products/Dressers/cupboard-g3ab8729a5_1280_pdb8on.png",
    count: 12,
    sold: 25,
    tags: "Dresser , Wooden Dresser , Double Dresser ",
    reviews: 22,
    comments: [
      {
        Name: "Matthew",
        Email: "",
        date: "7/7/2023",
        Comment:
          "Find tranquility and storage solutions in this stylish dresser.",
      },
    ],
  },
  {
    id: 5,
    Name: "Cozy Table",
    category: "Tables",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elite. Sequi, perferendis beatae asperiores.",
    price: 1328000,
    discount: true,
    sale: 664000,
    rate: 4,
    imageLink:
      "https://res.cloudinary.com/drkevmgk2/image/upload/v1689644180/FurniProApp/Products/Tables/wooden-g25b2e182f_1280_k3jzhk.png",
    count: 16,
    sold: 14,
    tags: "Table , Wooden Table , Disk",
    reviews: 7,
    comments: [
      {
        Name: "James",
        Email: "",
        date: "7/13/2023",
        Comment:
          "A harmonious centerpiece for delightful meals and memorable gatherings.",
      },
    ],
  },
  {
    id: 6,
    Name: "DreamCloud Bed",
    category: "Beds",
    description:
      "DreamCloud Bed: Experience the ultimate luxury and comfort with the DreamCloud Bed, designed to provide a restful and rejuvenating sleep experience like never before.",
    price: 1494000,
    discount: false,
    sale: 996000,
    rate: 4.5,
    imageLink:
      "https://res.cloudinary.com/drkevmgk2/image/upload/v1689547092/FurniProApp/Products/Beds/4_nrjxsq.png",
    count: 20,
    sold: 13,
    tags: "Bed , wooden Bed , steel Bed",
    reviews: 11,
    comments: [
      {
        Name: "Emily",
        Email: "",
        date: "7/1/2023",
        Comment: "The epitome of luxury and dream-like comfort.",
      },
      {
        Name: "Daniel",
        Email: "",
        date: "7/3/2023",
        Comment:
          "A sleep sanctuary that delivers heavenly rest and unrivaled comfort",
      },
    ],
  },
  {
    id: 7,
    Name: "Serene Lounge Sofa",
    category: "Sofa",
    description:
      "Embrace the tranquility of the Serene Lounge Sofa, offering a perfect blend of elegance and cozy comfort.",
    price: 664000,
    discount: true,
    sale: 498000,
    rate: 4.5,
    imageLink:
      "https://res.cloudinary.com/drkevmgk2/image/upload/v1689550236/FurniProApp/Products/sofa/sofa-ga8577cf49_1280-transformed_ke8hei.png",
    count: 32,
    sold: 8,
    tags: "Chair , Sofa , Single Sofa",
    reviews: 4,
    comments: [
      {
        Name: "Mia",
        Email: "",
        date: "7/13/2023",
        Comment:
          "Lounge in tranquility and embrace the serenity of pure comfort.",
      },
    ],
  },
  {
    id: 8,
    Name: "Accent Chair",
    category: "Chairs",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elite. Sequi, perferendis beatae asperiores.",
    price: 664000,
    discount: true,
    sale: 332000,
    rate: 3,
    imageLink:
      "https://res.cloudinary.com/drkevmgk2/image/upload/v1689589616/FurniProApp/Products/Chairs/chair-ga087e88d2_1280_ckw5k0.png",
    count: 22,
    sold: 10,
    tags: "Chair , Accent Chair",
    reviews: 5,
    comments: [
      {
        Name: "Sophia",
        Email: "",
        date: "7/13/2023",
        Comment: "A stylish addition to any room.",
      },
    ],
  },
];

module.exports = products;

// {
//   id: 7,
//   Name: "Sofa",
// category : "Sofa"  ,
// description:
//     "Lorem ipsum, dolor sit amet consectetur adipisicing elite. Sequi, perferendis beatae asperiores.",
//   price: 200,
//   discount : false ,
//   sale : 200 ,
//   rate : 4.5 ,
//   imageLink: "../../Imgs/Products/Bed room.png" ,
//   count : 12 ,
//   sold : 33  ,
//   tags : "Chair , Sofa , Single  Sofa" ,
//   reviews : 32,
//   comments: [
//     {
//       Name: "dfdfdf",
//     Email: "dfdfddff",
//     date: "7/13/2023",
//     Comment: "dfdffddfdf", }

//   ],

// },
// {
//   id: 8,
//   Name: "Bed",
// category : "Tables"  ,
// description:
//     "Lorem ipsum, dolor sit amet consectetur adipisicing elite. Sequi, perferendis beatae asperiores.",
//   price: 300,
//   sale : 200 ,
//   discount : false ,
//   rate : 4.5 ,
//   imageLink: "../../Imgs/Products/Bed room.png" ,
//   count : 11 ,
//   sold : 10 ,
//   tags : "Bed , wooden Bed , steel  Bed" ,
//   reviews : 14 ,
//   comments: [
//     {
//       Name: "dfdfdf",
//     Email: "dfdfddff",
//     date: "7/13/2023",
//     Comment: "dfdffddfdf", }

//   ],

// },
