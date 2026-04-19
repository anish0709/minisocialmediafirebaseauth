import React, { useEffect, useState } from 'react';
import { CiShare1 } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";

const Mypost = ({ setShowNavbar }) => {
    setShowNavbar(true);
    const [data, setData] = useState([]);
    const [likes, setLikes] = useState([]);

    const handleShare = (post) => {
        if (navigator.share) {
            navigator.share({
                title: post.title,
                text: post.description,
                url: window.location.href,
            })
            .then(() => console.log('Successful share'))
            .catch((error) => console.log('Error sharing', error));
        } else {
            console.log('Web Share API is not supported in your browser.');
        }
    };

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("USERDATA"));
        if (!user) return;
    
        const likeKey = `likes_${user.email}`;
        const storedLikes = JSON.parse(localStorage.getItem(likeKey) || "[]");
    
        setLikes(storedLikes);
    
        const posts = JSON.parse(localStorage.getItem("posts") || "[]");
        const userPosts = posts.filter((post) => post.email === user.email);
        setData(userPosts);
    }, []);

    const handleLike = (id) => {
        const user = JSON.parse(localStorage.getItem("USERDATA"));
        if (!user) return;
    
        const likeKey = `likes_${user.email}`;
    
        // get users likes
        let userLikes = JSON.parse(localStorage.getItem(likeKey) || "[]");
    
        // get all posts
        let allPosts = JSON.parse(localStorage.getItem("posts") || "[]");
    
        // find post
        const index = allPosts.findIndex(p => p.id === id);
    
        if (index === -1) return;
    
        if (userLikes.includes(id)) {
            // UNLIKE
            userLikes = userLikes.filter(pId => pId !== id);
            allPosts[index].likesCount -= 1;
        } else {
            // LIKE
            userLikes.push(id);
            allPosts[index].likesCount += 1;
        }
    
        localStorage.setItem(likeKey, JSON.stringify(userLikes));
        localStorage.setItem("posts", JSON.stringify(allPosts));
    
        setLikes(userLikes);
        const userPosts = allPosts.filter((post) => post.email === user.email);
        setData(userPosts);
    };

    return (
        <div className="container">
            {data.map((post) => (
                <div className="card mb-3" style={{ maxWidth: "540px" }} key={post.id}>
                    <div className="row g-0">
                        <div className="col-md-4">
                            <img src={post.image} className="img-fluid rounded-start" alt="..." />
                        </div>
                        <div className="col-md-8">
                            <div className="card-body">
                                <h5 className="card-title">{post.title}</h5>
                                <p className="card-text">{post.description}</p>
                                <p className="card-text"><small className="text-muted">{post.likesCount} likes</small></p>
                            </div>
                        </div>
                        <div className="d-flex">
                            <button className="btn" onClick={() => handleLike(post.id)} style={{ color: likes.includes(post.id) ? "red" : "" }}>
                                <FaHeart />
                            </button>
                            <button className="btn" onClick={() => handleShare(post)} >
                                <CiShare1 />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Mypost;
