import { useContext, useMemo } from "react";
import { Context } from "../main";
import { storeActions } from "../store";

export default function useGlobalReducer() {
  const { store, dispatch } = useContext(Context);
  const actions = useMemo(() => storeActions(dispatch), [dispatch]);
  return { store, actions };
}