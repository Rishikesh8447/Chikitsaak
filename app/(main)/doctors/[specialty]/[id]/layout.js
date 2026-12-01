import { getDoctorById } from '@/actions/appointments';
import { DoctorProfileHeader } from '@/components/doctor-profile-header';
import { PRIVATE_NOINDEX_ROBOTS } from '@/lib/seo';
import { notFound } from 'next/navigation';
import React from 'react'

export async function generateMetadata({params}){
 const { id } = await params;
 const { doctor } = await getDoctorById(id);
 if (!doctor) notFound();

 const experienceText = doctor.experience ? ` with ${doctor.experience} years of experience` : "";
 return {
    title: `Dr. ${doctor.name}`,
    description: `Book a consultation with Dr. ${doctor.name}, ${doctor.specialty || "Medical"} specialist${experienceText} on Chikitsaak.`,
    robots: PRIVATE_NOINDEX_ROBOTS,
 };
}


const DoctorProfileLayout = async({children,params}) => {
 const { id, specialty } = await params;
 const { doctor } = await getDoctorById(id);

 if(!doctor) notFound();
  return (
    
    <div className='container mx-auto px-4 py-8'> 
      <DoctorProfileHeader specialty={specialty} />
      {children}
    </div>
  )
}

export default DoctorProfileLayout
