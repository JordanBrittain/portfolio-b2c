function PageContainer({ children }) {
    return <div id="nav" className="w-full pt-20 flex flex-col">
        {children}
    </div>;
}

export default PageContainer;