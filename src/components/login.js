import React, { useContext } from 'react'
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { UserProvider, UserContext } from '../Contexts/UserContext';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
export default function Login() {
    const { setUser } = useContext(UserContext);
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,

        formState: { errors },
    } = useForm();

    const formSubmit = async (data) => {
        const res = await fetch('http://127.0.0.1:8000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        const result = await res.json();
        if (result.status === true) {
            localStorage.setItem('accessToken', result.access_token);
            toast('login successful');
            toast('Welcome ', result.user.firstName);
            navigate('/');
            setUser(result.user);

        }
        else {
            toast(result.error);
        }
    }
    return (
        <>
            <section className=" p-3 p-md-4 p-xl-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-12 col-md-9 col-lg-7 col-xl-6 col-xxl-5">
                            <div className="card border border-light-subtle rounded-4">
                                <div className="card-body p-3 p-md-4 p-xl-5">
                                    <form onSubmit={handleSubmit(formSubmit)} >
                                        <div className="row">
                                            <div className="col-12">
                                                <div className="mb-5">
                                                    <h4 className="text-center">Login Here</h4>
                                                </div>
                                            </div>
                                        </div>


                                        <div className="row gy-3 overflow-hidden">
                                            <div className="col-12">
                                                <div className="form-floating mb-3">
                                                    <input type="text" {...register('email', { required: true })} className="form-control" name="email" id="email" placeholder="name@example.com" />
                                                    <label htmlFor="email" className="form-label">Email</label>

                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-floating mb-3">
                                                    <input type="password" {...register('password', { required: true })} className="form-control" name="password" id="password" placeholder="Password" />
                                                    <label htmlFor="password" className="form-label">Password</label>

                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="d-grid">
                                                    <button className="btn bsb-btn-xl btn-primary py-3" type="submit">Log in now</button>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="row">
                                            <div className="col-12">
                                                <hr className="mt-5 mb-4 border-secondary-subtle" />
                                                <div className="d-flex gap-2 gap-md-4 flex-column flex-md-row justify-content-center">
                                                    {/* <Link to={'/register'} className="link-secondary text-decoration-none" > Create new account</Link> */}

                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <ToastContainer />
        </>
    )
}
