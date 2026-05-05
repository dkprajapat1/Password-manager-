import React, { useRef, useState, useEffect, use } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { defineElement, Hover } from "@lordicon/element";
import { v4 as uuidv4 } from "uuid";

const Mainpage = () => {
    const ref = useRef();
    const [show, setshow] = useState(true)
    const [data, setdata] = useState(() => {
        const saved = localStorage.getItem("form");
        return saved ? JSON.parse(saved) : [];
    });
    const [form, setform] = useState({ site: "", name: "", pass: "" });

    useEffect(() => {
        localStorage.setItem("form", JSON.stringify(data));
    }, [data]);


    const showpass = () => {
        setshow(!show);
    }

    const handle = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const savepass = () => {
        setdata([...data, { ...form, id: uuidv4() }])
        toast("Password saved... 🎉")
        // console.log(data)
    }

    const copyitem = (e) => {
        toast("Copied... 🎉")

        navigator.clipboard.writeText(e)
    }

    const deleteitem = (e) => {
        let c = confirm("Please confirm it!")
        if (c) {
            toast("Text deleted 🎉")
            setdata(data.filter(item => item.id !== e))
        }
    }
    const edititem = (e) => {
        setform(data.find(item => item.id === e))
        setdata(data.filter(item => item.id !== e))
    }
    defineElement();
    return (

        <>
            <ToastContainer
                position="top-right"
                autoClose={1500}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />

            {/* background  */}
            <div className="relative  min-h-[85vh]  w-full bg-slate-950 pt-1">
                {/* for background visit :- https://bg.ibelick.com/ */}
                <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] 
            bg-size-[14px_24px]">
                </div>


                {/* main div inputs */}
                <div className="bg-green-100/70  mt-5 w-[90vw] md:w-[70vw mx-auto rounded relative z-1 p-5 " >
                    <div>
                        <div className='my-2'>
                            <input className='border px-3 py-1 rounded-2xl w-full bg-white/70' value={form.site} name="site" onChange={handle} type="text" placeholder='URL' />
                        </div>

                        <div className="flex flex-col md:flex-row gap-4">
                            {/* Username */}
                            <input
                                className="border px-3 py-2 rounded-2xl w-full bg-white/70"
                                value={form.name}
                                name="name"
                                onChange={handle}
                                type="text"
                                placeholder="User name"
                            />
                            {/* Password */}
                            <div className="flex items-center w-full bg-white/70 rounded-2xl border pr-3">

                                <input
                                    className="px-3 py-2 w-full bg-transparent outline-none"
                                    value={form.pass}
                                    name="pass"
                                    onChange={handle}
                                    type={show ? "text" : "password"}
                                    placeholder="Password"
                                />
                                <div
                                    ref={ref}
                                    className="cursor-pointer flex items-center"
                                    onClick={showpass}
                                >
                                    {show ? (
                                        <lord-icon
                                            src="https://cdn.lordicon.com/dicvhxpz.json"
                                            trigger="hover"
                                            state="hover-cross"
                                            style={{ width: "28px", height: "28px" }}
                                        ></lord-icon>
                                    ) : (
                                        <lord-icon
                                            src="https://cdn.lordicon.com/dicvhxpz.json"
                                            trigger="hover"
                                            style={{ width: "28px", height: "28px" }}
                                        ></lord-icon>
                                    )}
                                </div>

                            </div>

                        </div>

                        <button className=' bg-white p-1 px-5 rounded-full flex justify-self-center items-center my-2 border cursor-pointer hover:bg-green-400' onClick={savepass}>
                            <div><lord-icon
                                src="https://cdn.lordicon.com/hmpomorl.json"
                                trigger="hover"
                                stroke="bold"
                                style={{ width: "30px", height: "30px" }}
                            ></lord-icon></div>
                            <div>Save</div>
                        </button>
                    </div>

                    {/* show data */}
                    <div className="space-y-4">
                        <div className='font-bold text-lg md:text-xl'>Your passwords</div>

                        {/* Desktop Table Header */}
                        <div className="hidden md:grid md:grid-cols-12 bg-green-400 rounded-xl px-4 py-3 text-sm lg:text-base font-semibold">
                            <div className="col-span-3 text-center">Site URL</div>
                            <div className="col-span-3 text-center">User Name</div>
                            <div className="col-span-3 text-center">Password</div>
                            <div className="col-span-3 text-center">Actions</div>
                        </div>

                        {/* Password Items */}
                        <div className="md:space-y-0">
                            {data.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-green-100 p-4 md:grid md:grid-cols-12 md:gap-2 md:items-center space-y-3 md:space-y-0">

                                    {/* Site URL */}
                                    <div className="md:col-span-3 flex items-center justify-between gap-2">
                                        <div className="flex-1 min-w-0">
                                            <div className="md:hidden text-xs font-semibold text-green-700 mb-1">Site</div>
                                            <a
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-green-800 text-sm md:text-base truncate block hover:underline"
                                                href={item.site}>
                                                {item.site}
                                            </a>
                                        </div>
                                        <button
                                            className="p-1 hover:bg-green-200 rounded transition-colors"
                                            onClick={() => copyitem(item.site)}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/hmqxevgf.json"
                                                trigger="hover"
                                                className="w-5 h-5"
                                            ></lord-icon>
                                        </button>
                                    </div>

                                    {/* Username */}
                                    < div className="md:col-span-3 flex items-center justify-between gap-2" >
                                        <div className="flex-1 min-w-0">
                                            <div className="md:hidden text-xs font-semibold text-green-700 mb-1">Username</div>
                                            <div className="text-sm md:text-base truncate">{item.name}</div>
                                        </div>
                                        <button
                                            className="p-1 hover:bg-green-200 rounded transition-colors"
                                            onClick={() => copyitem(item.name)}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/hmqxevgf.json"
                                                trigger="hover"
                                                className="w-5 h-5"
                                            ></lord-icon>
                                        </button>
                                    </div>

                                    {/* Password */}
                                    <div className="md:col-span-3 flex items-center justify-between gap-2">
                                        <div className="flex-1 min-w-0">
                                            <div className="md:hidden text-xs font-semibold text-green-700 mb-1">Password</div>
                                            <div className="text-sm md:text-base truncate font-mono">
                                                {"•".repeat(Math.min(item.pass.length, 12))}
                                            </div>
                                        </div>
                                        <button
                                            className="p-1 hover:bg-green-200 rounded transition-colors"
                                            onClick={() => copyitem(item.pass)}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/hmqxevgf.json"
                                                trigger="hover"
                                                className="w-5 h-5"
                                            ></lord-icon>
                                        </button>
                                    </div>

                                    {/* Actions */}
                                    <div className="md:col-span-3 flex gap-3 justify-center md:justify-center pt-2 md:pt-0 border-t md:border-t-0 border-green-300">
                                        <button
                                            className="p-2 hover:bg-red-100 rounded-lg transition-colors group"
                                            onClick={() => deleteitem(item.id)}
                                            title="Delete">
                                            <lord-icon
                                                src="https://cdn.lordicon.com/jzinekkv.json"
                                                trigger="hover"
                                                className="w-7 h-7 md:w-8 md:h-8"
                                            ></lord-icon>
                                        </button>

                                        <button
                                            className="p-2 hover:bg-blue-100 rounded-lg transition-colors group"
                                            onClick={() => edititem(item.id)}
                                            title="Edit">
                                            <lord-icon
                                                src="https://cdn.lordicon.com/exymduqj.json"
                                                trigger="hover"
                                                className="w-7 h-7 md:w-8 md:h-8"
                                            ></lord-icon>
                                        </button>
                                    </div>

                                </div>
                            ))}
                        </div>
                    </div>


                </div >


            </div >
        </>

    )
}

export default Mainpage
