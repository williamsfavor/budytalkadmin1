export default function ProfileStatsSkeleton(){
    return(
        <div className="w-[45%] h-full">
                          <div className="w-full flex items-center h-[18vh] pt-12 rounded-[8px] bg-gray-100 justify-center">
                              <div className="w-[90px] border-6 border-white h-[90px] loading rounded-full translate-y-[50px]"></div>
                          </div>
        
                          <div className="w-full pt-18 flex flex-col space-y-4 items-center justify-center">
                              <div className="px-18 py-3 loading rounded-full"></div>
                              <div className="px-12 py-2.5 loading rounded-full"></div>
                              <div className="px-18 py-5 mt-2 loading rounded"></div>
        
                              <div className="w-full flex items-center justify-center mt-6 space-x-5 px-6">
                                  <div className="px-12 h-[60px] py-5 mt-2 loading rounded"></div>
                                  <div className="px-12 h-[60px] py-5 mt-2 loading rounded"></div>
                                  <div className="px-12 h-[60px] py-5 mt-2 loading rounded"></div>
                              </div>
        
                              <div className="w-full loading mt-5 h-[120px] rounded-[8px]">
        
                              </div>
                          </div>
                      </div>
    );
}