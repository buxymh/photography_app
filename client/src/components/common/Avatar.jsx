function Avatar({ url, username, size = 'w-8 h-8' }) {
    if (url) {
        return(
            <img 
               src={url}
               alt={username}
               className={`${size} rounded-full object-cover`}
            />
        );
    }
    return(
        <div className={`${size} rounded-full bg-gray-300 flex items-center justify-center text-white font-semibold text-sm`}>
            {username?.charAt(0).toUpperCase()}
        </div>
    );
}

export default Avatar;