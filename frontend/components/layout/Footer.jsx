const Footer = () => {
  return (

    <footer
      className="  bg-white   border-t  border-slate-200  px-6   py-3  shadow-sm  "    >
        
      <div className="flex flex-col md:flex-row items-center justify-between gap-2">

        {/* LEFT */}
        <p className="text-sm text-slate-500">

          © 2026 Aplikasi Support NewAPKT

        </p>

        {/* RIGHT */}
        <div className="flex items-center gap-4 text-sm text-slate-500">

          <span>
            Version 1.0.0
          </span>

          <span className="hidden md:block">
            Developed by IT Team
          </span>

        </div>

      </div>

    </footer>

  );
};

export default Footer;