import {createClient} from 'https://esm.sh/@supabase/supabase-js@2';
export const supabase=createClient('https://swfgbrnimesatnedokex.supabase.co','sb_publishable_ECDqUhnWoUh6zryGonRVpQ_VIFNuvCM');
export async function run(query){const {data,error}=await query;if(error)throw Error(error.message);return data;}
