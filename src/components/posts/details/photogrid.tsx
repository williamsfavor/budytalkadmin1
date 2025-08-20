interface MediaItem {
    url: string;
}


interface MediaGridProps {
    postDetails: any;
}

function isLink(string: string): boolean {
    const urlPattern = /^(https?:\/\/)?([\w-]+\.[\w-]+(\.[\w-]+)*)(\/[\w\-@./?%&=]*)?$/;
    return urlPattern.test(string.trim());
}

const MediaGrid: React.FC<MediaGridProps> = ({ postDetails }) => {
    const MAX_IMAGES = 4; // Maximum images to display before showing "+n"
    const media = postDetails?.content?.media || [];
    const extraImages = media.length > MAX_IMAGES ? media.length - MAX_IMAGES : 0;

    // Dynamic grid class based on number of images
    const gridClass = media.length === 1 
        ? "w-full"
        : "grid grid-cols-1 sm:grid-cols-2 gap-2";

    return (
        <>
            {media.length > 0 && (
                <div className={gridClass}>
                    {media.slice(0, MAX_IMAGES).map((item: MediaItem, index: number) => (
                        <div key={item.url} className="relative w-auto h-auto flex flex-col shadow rounded-lg overflow-hidden">
                            {isLink(item.url) ? (
                                <img
                                    src={item.url}
                                    alt="Media content"
                                    className="w-full h-[300px] rounded-t-lg"
                                ></img>
                                
                            ) : (
                                <div className="w-full h-auto bg-gray-200 rounded-t-lg">
                                    {JSON.stringify(isLink(item.url))}
                                </div>
                            )}
                            {index === MAX_IMAGES - 1 && extraImages > 0 && (
                                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-t-lg">
                                    <span className="text-white text-lg font-bold">+{extraImages} more</span>
                                </div>
                            )}
                            <div className="p-2">
                                <div className="text-sm text-gray-500">image</div>
                                <a
                                    href={item.url}
                                    className="text-purple-600 w-1/2 truncate hover:underline text-sm  block"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {item.url.slice(0, 60)}
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
};

export default MediaGrid;