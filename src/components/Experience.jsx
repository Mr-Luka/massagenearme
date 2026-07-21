// import React, { useState, useEffect } from 'react';

// import aromatherapy from '../assets/pictures/icons/essential.png';
// import ledMat from '../assets/pictures/icons/redlight.png';
// import guasha from '../assets/pictures/icons/heat.png';
// import cupping from '../assets/pictures/icons/cup.png';
// import cbd from '../assets/pictures/icons/cbd.png';
// import ointments from '../assets/pictures/icons/medical.png';
// import freshEyes from '../assets/pictures/icons/eyemask.png';
// import faceMask from '../assets/pictures/icons/face.png';
// import linen from '../assets/pictures/linen.jpg';
// import herbalpillow from '../assets/pictures/icons/herbalpillow.png'

// const amenities = [
//   { icon: aromatherapy, title: 'Aromatherapy', desc: 'Curated essential oil blends included with every session' },
//   { icon: ledMat, title: 'LED Red Light Mat', desc: 'Full-body photobiomodulation therapy on the table during service' },
//   // { icon: guasha, title: 'Heated Vibration Gua Sha', desc: 'Advanced fascia release with therapeutic heat and vibration' },
//   // { icon: cupping, title: 'Static & Gliding Cupping', desc: 'Myofascial decompression to lift and release tissue layers' },
//   { icon: cbd, title: 'CBD Oil & Lotion', desc: 'Premium CBD-infused products for deeper relief and recovery' },
//   { icon: ointments, title: 'Medical Ointments', desc: 'Clinical-grade topicals for targeted pain and inflammation' },
//   { icon: herbalpillow, title: 'Herbal Neck Pillow', desc: 'Warmed, botanical-infused organic heat packs placed along major kinetic chain anchors to melt defensive muscle guarding.' },
//   { icon: freshEyes, title: 'Fresh Eyes Treatment', desc: 'Cooling eye therapy to reduce puffiness and eye strain' },
//   // { icon: faceMask, title: 'Face Mask', desc: 'Complimentary facial masking for full-sensory relaxation' },
// ];

// const linens = [
//   { label: 'Sheets', value: 'Organic handmade linen' },
//   { label: 'Blanket', value: 'Rich pastel sage green' },
//   { label: 'Oils', value: 'High-grade massage & essential oils' },
//   { label: 'Products', value: 'All medical-grade, all included' },
// ];

// // export default function Experience() {
// //   const [isDesktop, setIsDesktop] = useState(
// //     typeof window !== 'undefined' && window.innerWidth >= 1200
// //   );

// //   useEffect(() => {
// //     const handleResize = () => setIsDesktop(window.innerWidth >= 1200);
// //     window.addEventListener('resize', handleResize);
// //     return () => window.removeEventListener('resize', handleResize);
// //   }, []);

// //   return (
// //     <section
// //       id="experience"
// //       style={{
// //         background: 'var(--cream)',
// //         padding: 'clamp(80px, 10vw, 140px) 0',
// //         overflow: 'hidden',
// //       }}
// //     >
// //       <div
// //         style={{
// //           maxWidth: 'var(--container)',
// //           margin: '0 auto',
// //           padding: '0 clamp(20px, 5vw, 48px)',
// //         }}
// //       >

// //         {/* Header */}
// //         <div
// //           style={{
// //             marginBottom: 'clamp(48px, 8vw, 72px)',
// //             maxWidth: '700px',
// //           }}
// //         >
// //           <div
// //             style={{
// //               display: 'flex',
// //               alignItems: 'center',
// //               gap: '12px',
// //               marginBottom: '20px',
// //             }}
// //           >
// //             <div
// //               style={{
// //                 width: '24px',
// //                 height: '1px',
// //                 background: 'var(--sage)',
// //               }}
// //             />

// //             <span
// //               style={{
// //                 fontSize: '11px',
// //                 fontWeight: 500,
// //                 letterSpacing: '0.14em',
// //                 textTransform: 'uppercase',
// //                 color: 'var(--sage)',
// //               }}
// //             >
// //               The Experience
// //             </span>
// //           </div>

// //           <h2
// //             style={{
// //               fontFamily: 'var(--font-display)',
// //               fontSize: 'clamp(38px, 10vw, 64px)',
// //               fontWeight: 300,
// //               lineHeight: 1.05,
// //               color: 'var(--warm-black)',
// //               marginBottom: '20px',
// //             }}
// //           >
// //             Everything included.
// //             <br />
// //             <em style={{ fontStyle: 'italic' }}>
// //               Nothing extra.
// //             </em>
// //           </h2>

// //           <p
// //             style={{
// //               fontSize: 'clamp(14px, 3.5vw, 16px)',
// //               color: 'var(--text-secondary)',
// //               lineHeight: 1.8,
// //               maxWidth: '500px',
// //             }}
// //           >
// //             We arrive with a full setup. Every amenity below is complimentary —
// //             no add-on fees, no surprises. Just an extraordinary session,
// //             start to finish.
// //           </p>
// //         </div>

// //         {/* Amenity grid */}
// //         <div
// //           style={{
// //             display: 'grid',
// //             gridTemplateColumns: isDesktop
// //               ? 'repeat(3, 1fr)'
// //               : 'repeat(auto-fit, minmax(220px, 1fr))',
// //             gap: '1px',
// //             background: 'var(--border)',
// //             borderRadius: '18px',
// //             overflow: 'hidden',
// //             marginBottom: 'clamp(64px, 10vw, 100px)',
// //           }}
// //         >
// //           {amenities.map((a, i) => (
// //             <div
// //               key={i}
// //               style={{
// //                 background: 'var(--cream)',
// //                 padding: 'clamp(24px, 5vw, 32px)',
// //                 transition: 'background 0.25s ease',
// //               }}
// //               onMouseEnter={(e) =>
// //                 (e.currentTarget.style.background = 'var(--white)')
// //               }
// //               onMouseLeave={(e) =>
// //                 (e.currentTarget.style.background = 'var(--cream)')
// //               }
// //             >
// //               <img
// //                 src={a.icon}
// //                 alt={a.title}
// //                 style={{
// //                   width: '42px',
// //                   height: '42px',
// //                   objectFit: 'contain',
// //                   marginBottom: '18px',
// //                 }}
// //               />

// //               <h4
// //                 style={{
// //                   fontFamily: 'var(--font-display)',
// //                   fontSize: 'clamp(18px, 4vw, 20px)',
// //                   fontWeight: 400,
// //                   color: 'var(--warm-black)',
// //                   marginBottom: '10px',
// //                   lineHeight: 1.2,
// //                 }}
// //               >
// //                 {a.title}
// //               </h4>

// //               <p
// //                 style={{
// //                   fontSize: '13px',
// //                   color: 'var(--text-secondary)',
// //                   lineHeight: 1.7,
// //                 }}
// //               >
// //                 {a.desc}
// //               </p>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Linen section */}
// //         <div
// //           style={{
// //             display: 'grid',
// //             gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
// //             gap: 'clamp(40px, 8vw, 80px)',
// //             alignItems: 'center',
// //           }}
// //         >

// //           {/* Left */}
// //           <div>
// //             <h3
// //               style={{
// //                 fontFamily: 'var(--font-display)',
// //                 fontSize: 'clamp(30px, 8vw, 48px)',
// //                 fontWeight: 300,
// //                 lineHeight: 1.1,
// //                 color: 'var(--warm-black)',
// //                 marginBottom: '32px',
// //               }}
// //             >
// //               Handmade organic linens.
// //               <br />
// //               Because the details matter.
// //             </h3>

// //             <div
// //               style={{
// //                 display: 'flex',
// //                 flexDirection: 'column',
// //               }}
// //             >
// //               {linens.map((l, i) => (
// //                 <div
// //                   key={i}
// //                   style={{
// //                     display: 'flex',
// //                     justifyContent: 'space-between',
// //                     alignItems: 'flex-start',
// //                     flexWrap: 'wrap',
// //                     gap: '10px',
// //                     padding: '16px 0',
// //                     borderBottom:
// //                       i < linens.length - 1
// //                         ? '1px solid var(--border)'
// //                         : 'none',
// //                   }}
// //                 >
// //                   <span
// //                     style={{
// //                       fontSize: '12px',
// //                       fontWeight: 600,
// //                       letterSpacing: '0.08em',
// //                       textTransform: 'uppercase',
// //                       color: 'var(--text-tertiary)',
// //                     }}
// //                   >
// //                     {l.label}
// //                   </span>

// //                   <span
// //                     style={{
// //                       fontSize: '14px',
// //                       color: 'var(--text-secondary)',
// //                       textAlign: 'right',
// //                       maxWidth: '260px',
// //                       lineHeight: 1.6,
// //                     }}
// //                   >
// //                     {l.value}
// //                   </span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>

// //           {/* Right Image */}
// //           <div
// //             style={{
// //               position: 'relative',
// //               height: 'clamp(320px, 55vw, 500px)',
// //               borderRadius: '18px',
// //               overflow: 'hidden',
// //             }}
// //           >
// //             <img
// //               src={linen}
// //               alt="Luxury massage setup with organic linen"
// //               style={{
// //                 width: '100%',
// //                 height: '100%',
// //                 objectFit: 'cover',
// //                 filter: 'saturate(0.7) brightness(1.05)',
// //               }}
// //             />

// //             {/* Swatches */}
// //             <div
// //               style={{
// //                 position: 'absolute',
// //                 bottom: '20px',
// //                 left: '20px',
// //                 right: '20px',
// //                 display: 'flex',
// //                 flexWrap: 'wrap',
// //                 gap: '10px',
// //               }}
// //             >
// //               {/* Beige */}
// //               <div
// //                 style={{
// //                   display: 'flex',
// //                   gap: '8px',
// //                   alignItems: 'center',
// //                   background: 'rgba(247,244,239,0.88)',
// //                   backdropFilter: 'blur(8px)',
// //                   padding: '10px 14px',
// //                   borderRadius: '999px',
// //                 }}
// //               >
// //                 <div
// //                   style={{
// //                     width: '16px',
// //                     height: '16px',
// //                     borderRadius: '50%',
// //                     background: '#E8DECE',
// //                     border: '1px solid rgba(0,0,0,0.1)',
// //                   }}
// //                 />

// //                 <span
// //                   style={{
// //                     fontSize: '11px',
// //                     color: 'var(--text-secondary)',
// //                     fontWeight: 500,
// //                   }}
// //                 >
// //                   Linen beige
// //                 </span>
// //               </div>

// //               {/* Sage */}
// //               <div
// //                 style={{
// //                   display: 'flex',
// //                   gap: '8px',
// //                   alignItems: 'center',
// //                   background: 'rgba(247,244,239,0.88)',
// //                   backdropFilter: 'blur(8px)',
// //                   padding: '10px 14px',
// //                   borderRadius: '999px',
// //                 }}
// //               >
// //                 <div
// //                   style={{
// //                     width: '16px',
// //                     height: '16px',
// //                     borderRadius: '50%',
// //                     background: '#8FA888',
// //                     border: '1px solid rgba(0,0,0,0.1)',
// //                   }}
// //                 />

// //                 <span
// //                   style={{
// //                     fontSize: '11px',
// //                     color: 'var(--text-secondary)',
// //                     fontWeight: 500,
// //                   }}
// //                 >
// //                   Pastel sage
// //                 </span>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //       </div>
// //     </section>
// //   );
// // }