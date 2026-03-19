import React from 'react';
import { useForm } from "react-hook-form";

const Inscription = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    
    const onSubmit = async (data) => {
        try {
            const response = await fetch("http://localhost:3000/api/user/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                const result = await response.json();
            }
        } catch (error) {
            console.error("Erreur réseau :", error);
        }
    }; 

    return (
        <div className='text-white items-center justify-center flex content-center min-h-screen w-full'>
            <div className='bg-white mt-10 h-auto py-8 w-120 flex-col justify-center rounded-2xl'>
                <h1 className='title text-black mt-5 text-center'>Créez votre compte</h1>
                <div>
                    
                    <form className='text-black' onSubmit={handleSubmit(onSubmit)}>
                        <div className='mt-10 ml-10'>
                            <label className='text-black'> Prénom </label>
                            <br />
                            <input 
                                type="text" 
                                className='border border-black rounded-2xl w-9/10 h-8 p-2'
                                {...register("first_name", { required: true })} 
                            />
                            {errors.first_name && <p className="text-red-500 text-xs font-bold">Veuillez entrer votre prénom</p>}
                        </div>

                        <div className='mt-10 ml-10'>
                            <label className='text-black'> Nom de famille </label>
                            <br />
                            <input 
                                type="text" 
                                className='border border-black rounded-2xl w-9/10 h-8 p-2' 
                                {...register("last_name", { required: true })}
                            />
                            {errors.last_name && <p className="text-red-500 text-xs font-bold">Veuillez entrer votre nom</p>}
                        </div>

                        <div className='mt-10 ml-10'>
                            <label className='text-black'> Email </label>
                            <br />
                            <input 
                                type="email" 
                                className='border border-black rounded-2xl w-9/10 h-8 p-2'
                                {...register("email", { required: "Email requis", pattern: /^\S+@\S+$/i })} 
                            />
                            {errors.email && <p className="text-red-500 text-xs font-bold">{errors.email.message}</p>}
                        </div>

                        <div className='mt-10 ml-10'>
                            <label className='text-black'> Mot de passe </label>
                            <br />
                            <input 
                                type="password" 
                                className='border border-black rounded-2xl w-9/10 h-8 p-2' 
                                {...register("password", { required: "Entrez un mot de passe", minLength: 6 })} 
                            />
                            {errors.password && <p className="text-red-500 text-xs font-bold">Le mot de passe doit contenir minimum 6 caractères</p>}
                        </div>

                        <div className='flex items-center justify-center'>
                            <button type="submit" className='bg-black p-4 rounded-2xl mt-5 text-white'>
                                S'inscrire
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Inscription;