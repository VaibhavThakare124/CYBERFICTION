export default function Page1() {
    return (
      <div id="page1" className="relative h-screen w-screen bg-white">
        <div id="right-text" className="absolute top-[30%] left-[10%]">
          <h3 className="text-gray-500 font-light">CYBERFICTION / KEY WORD</h3>
          <h1 className="text-5xl leading-[1.5]">
            HAVE FUN<br/>LET'S PLAY<br/>JUST BE TOGETHER
          </h1>
        </div>
        <div id="left-text" className="absolute top-[50%] right-[10%] text-right">
          <h1 className="text-5xl leading-[1.5]">
            MAKE A STORY<br/>TAKE A CHANCE<br/>BUILD AND OWNED
          </h1>
          <h3 className="text-gray-500 font-light">..AND MAINTAIN GOOD HUMANITY</h3>
        </div>
      </div>
    );
  }
  