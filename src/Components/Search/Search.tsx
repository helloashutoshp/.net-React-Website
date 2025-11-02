import React, { useState } from "react";
import { searchCompanies } from "../../Api";

type Props = {};

const Search = (props: Props) => {
  const [search, setSeacrh] = useState<string>("");
  const handleChange = (e: any) => {
    setSeacrh(e.target.value);
  };

  const onClick = async (e: any) => {
    const res = await searchCompanies(search);
    alert(JSON.stringify(res.data));
  };

  return (
    <div>
      <input type="text" value={search} onChange={(e) => handleChange(e)} />
      <button onClick={(e) => onClick(e)}>Click me</button>
    </div>
  );
};

export default Search;
