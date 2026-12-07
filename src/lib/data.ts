export type Product = { id:number; name:string; category:string; price:number; unit:string; image:string; description:string };
export const products: Product[] = [
 {id:1,name:"Maïs jaune",category:"Céréales",price:32,unit:"sac de 50 kg",image:"https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=80",description:"Maïs de qualité destiné aux ménages et aux transformateurs."},
 {id:2,name:"Haricots",category:"Légumineuses",price:48,unit:"sac de 50 kg",image:"https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=900&q=80",description:"Haricots soigneusement sélectionnés et conditionnés."},
 {id:3,name:"Farine de maïs",category:"Transformation",price:18,unit:"sac de 25 kg",image:"https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80",description:"Farine pour la préparation de vos repas quotidiens."},
 {id:4,name:"Arachides",category:"Légumineuses",price:40,unit:"sac de 25 kg",image:"https://images.unsplash.com/photo-1567892737950-30c4db37cd89?auto=format&fit=crop&w=900&q=80",description:"Arachides adaptées à la consommation et à la transformation."}
];