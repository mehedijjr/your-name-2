document.addEventListener('DOMContentLoaded', () => {
    const fullscreenButton = document.getElementById('fullscreenButton');
    const youtubePlayer = document.getElementById('youtubePlayer'); 

    if (fullscreenButton && youtubePlayer) {

        // ওরিয়েন্টেশন লক করার ফাংশন
        function lockOrientation() {
            // যদি API সাপোর্ট করে, তবে ডিভাইসটিকে ল্যান্ডস্কেপে লক করার চেষ্টা করবে
            if (screen.orientation && screen.orientation.lock) {
                // 'landscape' মোডে লক করার চেষ্টা করা হলো
                screen.orientation.lock('landscape').catch(err => {
                    // যদি লক করতে না পারে (যেমন iOS-এ), তবে কনসোলে একটি বার্তা দেখাবে
                    console.warn("Screen orientation lock attempt failed or was denied:", err.name);
                });
            } else if (screen.lockOrientation) { // কিছু পুরোনো ব্রাউজারের জন্য
                screen.lockOrientation('landscape');
            }
        }

        // ওরিয়েন্টেশন আনলক করার ফাংশন
        function unlockOrientation() {
            if (screen.orientation && screen.orientation.unlock) {
                screen.orientation.unlock();
            } else if (screen.unlockOrientation) {
                screen.unlockOrientation();
            }
        }

        function launchFullScreen(element) {
            // ১. ফুলস্ক্রিন রিকোয়েস্ট
            if (element.requestFullscreen) {
                element.requestFullscreen();
            } else if (element.mozRequestFullScreen) {
                element.mozRequestFullScreen();
            } else if (element.webkitRequestFullscreen) {
                element.webkitRequestFullscreen();
            } else if (element.msRequestFullscreen) {
                element.msRequestFullscreen();
            }
            
            // ২. ফুলস্ক্রিন রিকোয়েস্টের ঠিক পরেই ওরিয়েন্টেশন লক করার চেষ্টা
            // এটি বেশিরভাগ আধুনিক ব্রাউজার মেনে চলে
            lockOrientation(); 
        }

        function exitFullScreen() {
            // ফুলস্ক্রিন থেকে বের হওয়ার জন্য সকল ব্রাউজারের প্রেফিক্স চেক
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.mozCancelFullScreen) {
                document.mozCancelFullScreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }

            // ওরিয়েন্টেশন আনলক করা 
            unlockOrientation(); 
        }

        function toggleFullScreen() {
            const isFullScreen = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
            
            if (isFullScreen) {
                exitFullScreen();
            } else {
                launchFullScreen(youtubePlayer); 
            }
        }

        fullscreenButton.addEventListener('click', toggleFullScreen);
        
        // নিশ্চিত করুন যে ফুলস্ক্রিন মোড থেকে বের হলে ওরিয়েন্টেশন আনলক হয়
        document.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement) unlockOrientation();
        });
        document.addEventListener('webkitfullscreenchange', () => {
            if (!document.webkitFullscreenElement) unlockOrientation();
        });
        document.addEventListener('mozfullscreenchange', () => {
            if (!document.mozFullScreenElement) unlockOrientation();
        });
        document.addEventListener('MSFullscreenChange', () => {
            if (!document.msFullscreenElement) unlockOrientation();
        });
    }
});